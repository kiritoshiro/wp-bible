#!/usr/bin/env node
/*
 * Which references assets/js/bible-frontend.js marks in a text. No browser and
 * no dependency: the few DOM calls the marking needs are stood in for here.
 *
 *   node tests/references.cjs
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/js/bible-frontend.js'), 'utf8');

/** The page after marking: text as strings, references as {value, book, chapter, …}. */
function mark(text, bookMap) {
    let result = [text];
    const parent = {tagName: 'P', classList: {contains: () => false}, closest: () => null};
    const node = {
        nodeValue: text,
        parentElement: parent,
        parentNode: {replaceChild: (fragment) => { result = fragment.children; }},
    };
    const document = {
        readyState: 'complete',
        body: {},
        addEventListener() {},
        querySelectorAll: () => [{}],
        createTreeWalker(root, what, filter) {
            const left = [node].filter((item) => filter.acceptNode(item) === 1);
            return {nextNode() { this.currentNode = left.shift(); return Boolean(this.currentNode); }};
        },
        createDocumentFragment: () => ({children: [], appendChild(child) { this.children.push(child); }}),
        createTextNode: (value) => value,
        createElement: () => ({attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }}),
    };
    vm.runInNewContext(source, {
        document,
        window: {addEventListener() {}},
        NodeFilter: {SHOW_TEXT: 4, FILTER_ACCEPT: 1, FILTER_REJECT: 2},
        BibleData: {ajaxurl: '', bookMap},
    });
    return result;
}

/** "chapter", "chapter-chapter", "chapter:verse" or "chapter:verse-verse" of every reference. */
function refs(text, bookMap) {
    return mark(text, bookMap).filter((part) => typeof part !== 'string').map((span) => {
        const a = span.attributes;
        const end = a['data-chapter-end'] ? `-${a['data-chapter-end']}` : '';
        const verse = a['data-verse-start'] ? `:${a['data-verse-start']}${a['data-verse-end'] ? `-${a['data-verse-end']}` : ''}` : '';
        return `${span.textContent} = ${a['data-book']} ${a['data-chapter']}${verse}${end}`;
    });
}

module.exports = {mark, refs};
if (require.main !== module) return;

const BOOKS = {'Danieliaus': 340, 'Dan': 340, 'Įst': 50, '2 Kor': 540, 'Kor': 530, 'Judo': 720, 'Mt': 470, 'Sk': 40};
const cases = {
    // Lists of chapters
    'ypač Danieliaus 2, 7 ir 8 skyrių pranašystėse': ['Danieliaus 2 = 340 2', '7 = 340 7', '8 = 340 8'],
    'Dan 2, 7 skyriuose': ['Dan 2 = 340 2', '7 = 340 7'],
    'Danieliaus 2 ir 7 skyriai': ['Danieliaus 2 = 340 2', '7 = 340 7'],
    '2 Kor 8, 9 sk. rašo': ['2 Kor 8 = 540 8', '9 = 540 9'],
    'Danieliaus knygoje 2, 7–9, 11 ir 12 skyriai': ['Danieliaus knygoje 2 = 340 2', '7–9 = 340 7-9', '11 = 340 11', '12 = 340 12'],
    'Dan 2, 4; 7, 8 skyriai': ['Dan 2, 4 = 340 2:4', '7 = 340 7', '8 = 340 8'],
    'Dan 2, 7 ir 8 skyriai; Mt 24, 15': ['Dan 2 = 340 2', '7 = 340 7', '8 = 340 8', 'Mt 24, 15 = 470 24:15'],
    'Dan 2,4; 7 ir 8 skyriai': ['Dan 2,4 = 340 2:4', '7 = 340 7', '8 = 340 8'],
    'Dan 2, 3 skyriai; 7, 8 skyriai; 9, 1': ['Dan 2 = 340 2', '3 = 340 3', '7 = 340 7', '8 = 340 8', '; 9, 1 = 340 9:1'],
    'Dan 2, 7 skyriuose. 14 klausimas': ['Dan 2 = 340 2', '7 = 340 7'],
    'Dan 2, 7 skyriai; 2 Kor 5 ir 6 skyriai': ['Dan 2 = 340 2', '7 = 340 7', '2 Kor 5 = 540 5', '6 = 540 6'],
    // Still verses
    'Dan 2, 7': ['Dan 2, 7 = 340 2:7'],
    'Dan 2, 7 ir 8 eilutės': ['Dan 2, 7 = 340 2:7'],
    'Įst 30, 1–10 skyriuje': ['Įst 30, 1–10 = 50 30:1-10'],
    'Dan 7, 13 ir Sk 8 skyrius': ['Dan 7, 13 = 340 7:13', 'Sk 8 = 40 8'],
    'Dan 2, 28; 7, 13. 14': ['Dan 2, 28 = 340 2:28', '; 7, 13 = 340 7:13', '. 14 = 340 7:14'],
    // Unchanged forms of whole chapters
    'Danieliaus 7–9 skyriuose': ['Danieliaus 7–9 skyriuose = 340 7-9'],
    'Judo 1, 3': ['Judo 1, 3 = 720 1:3'],
};

for (const [text, expected] of Object.entries(cases)) {
    assert.deepStrictEqual(refs(text, BOOKS), expected, text);
    assert.strictEqual(mark(text, BOOKS).map((part) => part.textContent ?? part).join(''), text, `text changed: ${text}`);
}
console.log(`references: ${Object.keys(cases).length} texts, all as expected`);
