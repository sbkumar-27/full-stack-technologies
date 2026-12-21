# Full Stack Technologies Lab

Weekly experiments and lab journals for the Full Stack Technologies course, covering web fundamentals and the MERN and MEAN stacks.

**Register Number:** 2025503082

## Experiments

| Exp. No | Date | Title | Files |
| :--- | :--- | :--- | :--- |
| 1 | 07/12/2026 | Foundation on Full Stack Development - Tools and Techniques | [Write-up](week-1/experiement1-7-12-2026.md) |
| 2a | 14/12/2026 | Study of Full Stack Web Development Technologies | [Write-up](week2/experiement2A-14-12-2026.md) |
| 2b | 14/12/2026 | Installation and Configuration of Full Stack Tools | [Write-up](week2/experiement2B-14-12-2026.md) |
| 3 | 21/12/2026 | Student Record Explorer | [Source code](week-3) |

## Lab journals

- [14 December 2026](git-journal/FullStackJournal14-12-2026.md): Experiments 1, 2a and 2b, including the setup problems and how they were fixed
- [21 December 2026](git-journal/FullStackJournal21-12-2026.md): Experiment 3

## Student Record Explorer

A browser app for managing student records, written in plain HTML, CSS and JavaScript. It has no dependencies and needs no server.

### Features

- Add and delete student records, with marks from 0 to 100 checked on entry
- Assign a grade to each mark automatically
- Search by name or subject as you type
- Show the total, average and highest mark for the records on screen
- Export records to `students.json` and import them from a JSON file
- Reset to the sample data

Records are kept in memory, so refreshing the page restores the sample data. Export first if you want to keep your changes.

### Run it

```bash
git clone https://github.com/sbkumar-27/full-stack-technologies.git
cd full-stack-technologies/week-3
```

Then open `index.html` in a web browser.

### Grades

| Mark | Grade |
| :--- | :--- |
| 90 and above | A+ |
| 80 to 89 | A |
| 70 to 79 | B |
| 60 to 69 | C |
| 50 to 59 | D |
| Below 50 | Needs practice |

### Import format

The file must contain an array of records. `id` and `mark` must be numbers.

```json
[
  { "id": 1, "name": "Asha", "subject": "Computer Science", "mark": 92 },
  { "id": 2, "name": "Ravi", "subject": "Mathematics", "mark": 84 }
]
```

## Technologies

- **Used in the code so far:** HTML, CSS, JavaScript
- **Studied and installed:** Node.js, Express.js, React.js (Vite), Angular, MongoDB

For installation steps and fixes for common Windows errors, see [Experiment 2b](week2/experiement2B-14-12-2026.md).

## Repository structure

```text
full-stack-technologies/
├── git-journal/
│   ├── FullStackJournal14-12-2026.md
│   └── FullStackJournal21-12-2026.md
├── week-1/
│   └── experiement1-7-12-2026.md
├── week2/
│   ├── experiement2A-14-12-2026.md
│   └── experiement2B-14-12-2026.md
├── week-3/
│   ├── index.html
│   ├── script.js
│   └── style.css
└── README.md
```
