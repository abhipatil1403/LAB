const UNITS = [
    {
        id: 1,
        name: "Unit 1 — Introduction to Time and Space Complexity",
        shortName: "Unit 1: Time & Space Complexity",
        questions: [
            {
                number: 1,
                statement: "Implement Insertion Sort and calculate the number of comparisons and shifts for best, average and worst cases.",
                file: "documents/Q01_Insertion_Sort.docx",
                filename: "Q01_Insertion_Sort.docx"
            },
            {
                number: 2,
                statement: "Implement Bubble Sort and analyze its time and space complexity for different input sizes.",
                file: "documents/Q02_Bubble_Sort.docx",
                filename: "Q02_Bubble_Sort.docx"
            },
            {
                number: 3,
                statement: "Implement Factorial using iterative and recursive approaches and compare their time and space complexity.",
                file: "documents/Q03_Factorial.docx",
                filename: "Q03_Factorial.docx"
            },
            {
                number: 4,
                statement: "Implement Matrix Multiplication and determine its time and space complexity.",
                file: "documents/Q04_Matrix_Multiplication.docx",
                filename: "Q04_Matrix_Multiplication.docx"
            }
        ]
    },
    {
        id: 2,
        name: "Unit 2 — Divide and Conquer",
        shortName: "Unit 2: Divide and Conquer",
        questions: [
            {
                number: 5,
                statement: "Implement Binary Search using iterative and recursive approaches and compare their performance.",
                file: "documents/Q05_Binary_Search.docx",
                filename: "Q05_Binary_Search.docx"
            },
            {
                number: 6,
                statement: "Implement Quick Sort and analyze best-case and worst-case performance for different input arrangements.",
                file: "documents/Q06_Quick_Sort.docx",
                filename: "Q06_Quick_Sort.docx"
            },
            {
                number: 7,
                statement: "Implement Quick Sort with different pivot-selection strategies and compare their performance.",
                file: "documents/Q07_Quick_Sort_Pivot_Strategies.docx",
                filename: "Q07_Quick_Sort_Pivot_Strategies.docx"
            },
            {
                number: 8,
                statement: "Implement Merge Sort and experimentally verify its O(n log n) time complexity.",
                file: "documents/Q08_Merge_Sort.docx",
                filename: "Q08_Merge_Sort.docx"
            },
            {
                number: 9,
                statement: "Implement Majority Element using Divide and Conquer and compare it with a simple counting approach.",
                file: "documents/Q09_Majority_Element.docx",
                filename: "Q09_Majority_Element.docx"
            },
            {
                number: 10,
                statement: "Find simultaneous maximum and minimum using Divide and Conquer with minimum number of comparisons.",
                file: "documents/Q10_Simultaneous_Max_Min.docx",
                filename: "Q10_Simultaneous_Max_Min.docx"
            },
            {
                number: 11,
                statement: "Implement the Selection Problem – kth smallest element using a Divide & Conquer approach.",
                file: "documents/Q11_Selection_Problem.docx",
                filename: "Q11_Selection_Problem.docx"
            }
        ]
    },
    {
        id: 3,
        name: "Unit 3 — Dynamic Programming",
        shortName: "Unit 3: Dynamic Programming",
        questions: [
            {
                number: 12,
                statement: "Implement Fibonacci using recursion and Dynamic Programming and compare execution time and space requirements.",
                file: "documents/Q12_Fibonacci.docx",
                filename: "Q12_Fibonacci.docx"
            },
            {
                number: 13,
                statement: "Solve the 0/1 Knapsack Problem using Dynamic Programming and display the selected items.",
                file: "documents/Q13_01_Knapsack.docx",
                filename: "Q13_01_Knapsack.docx"
            },
            {
                number: 14,
                statement: "Solve 0/1 Knapsack for multiple test cases and compare the results with different capacities.",
                file: "documents/Q14_Knapsack_Multiple_Test_Cases.docx",
                filename: "Q14_Knapsack_Multiple_Test_Cases.docx"
            },
            {
                number: 15,
                statement: "Solve the Travelling Salesman Problem using Dynamic Programming and determine the minimum-cost tour.",
                file: "documents/Q15_TSP_DP.docx",
                filename: "Q15_TSP_DP.docx"
            },
            {
                number: 16,
                statement: "Implement TSP using Dynamic Programming and compare its complexity with brute-force solution for small inputs.",
                file: "documents/Q16_TSP_DP_vs_Brute_Force.docx",
                filename: "Q16_TSP_DP_vs_Brute_Force.docx"
            },
            {
                number: 25,
                statement: "Solve the Subset Sum Problem using Dynamic Programming and determine whether a subset with the given sum exists.",
                file: "documents/Q25_Subset_Sum.docx",
                filename: "Q25_Subset_Sum.docx"
            },
            {
                number: 27,
                statement: "Solve the Rod Cutting Problem to obtain maximum revenue for a given rod length.",
                file: "documents/Q27_Rod_Cutting.docx",
                filename: "Q27_Rod_Cutting.docx"
            }
        ]
    },
    {
        id: 4,
        name: "Unit 4 — Greedy Strategy",
        shortName: "Unit 4: Greedy Strategy",
        questions: [
            {
                number: 17,
                statement: "Solve the Fractional Knapsack Problem using Greedy Strategy and compare it with 0/1 Knapsack.",
                file: "documents/Q17_Fractional_Knapsack.docx",
                filename: "Q17_Fractional_Knapsack.docx"
            },
            {
                number: 18,
                statement: "Implement Job Sequencing with Deadlines to maximize total profit.",
                file: "documents/Q18_Job_Sequencing.docx",
                filename: "Q18_Job_Sequencing.docx"
            },
            {
                number: 19,
                statement: "Implement Huffman Coding and generate Huffman codes for a given set of characters and frequencies.",
                file: "documents/Q19_Huffman_Coding.docx",
                filename: "Q19_Huffman_Coding.docx"
            },
            {
                number: 20,
                statement: "Implement Kruskal's algorithm for Minimum Spanning Tree",
                file: "documents/Q20_Kruskals_MST.docx",
                filename: "Q20_Kruskals_MST.docx"
            },
            {
                number: 21,
                statement: "Implement Prims's algorithm for Minimum Spanning Tree",
                file: "documents/Q21_Prims_MST.docx",
                filename: "Q21_Prims_MST.docx"
            },
            {
                number: 24,
                statement: "Solve the Coin Change Problem to find the minimum number of coins required to make a given amount.",
                file: "documents/Q24_Coin_Change.docx",
                filename: "Q24_Coin_Change.docx"
            }
        ]
    },
    {
        id: 5,
        name: "Unit 5 — Backtracking",
        shortName: "Unit 5: Backtracking",
        questions: [
            {
                number: 22,
                statement: "Implement the N-Queens Problem using Backtracking and display all possible solutions.",
                file: "documents/Q22_N_Queens.docx",
                filename: "Q22_N_Queens.docx"
            },
            {
                number: 23,
                statement: "Graph coloring problem for 4 nodes",
                file: "documents/Q23_Graph_Coloring.docx",
                filename: "Q23_Graph_Coloring.docx"
            },
            {
                number: 26,
                statement: "Solve the Sudoku Problem using Backtracking and display the completed grid.",
                file: "documents/Q26_Sudoku.docx",
                filename: "Q26_Sudoku.docx"
            }
        ]
    }
];

const collapsedUnits = new Set();

const questionBankEl = document.getElementById("questionBank");
const searchInputEl = document.getElementById("searchInput");
const clearSearchBtnEl = document.getElementById("clearSearchBtn");
const expandAllBtnEl = document.getElementById("expandAllBtn");
const collapseAllBtnEl = document.getElementById("collapseAllBtn");
const resultsStatusEl = document.getElementById("resultsStatus");
const emptyStateEl = document.getElementById("emptyState");
const resetEmptyBtnEl = document.getElementById("resetEmptyBtn");

function matchesQuery(question, unit, rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) {
        return true;
    }

    const qNumStr = String(question.number);
    const qPrefixed = "q" + qNumStr;
    const qPadded = "q" + qNumStr.padStart(2, "0");

    if (query === qNumStr || query === qPrefixed || query === qPadded) {
        return true;
    }

    const haystack = [
        "question " + qNumStr,
        qPrefixed,
        question.statement,
        unit.name
    ].join(" ").toLowerCase();

    return haystack.includes(query);
}

function renderQuestionBank() {
    const query = searchInputEl.value;
    const isSearching = query.trim().length > 0;
    clearSearchBtnEl.hidden = !isSearching;

    questionBankEl.innerHTML = "";
    let totalMatched = 0;
    let visibleUnits = 0;

    UNITS.forEach((unit) => {
        const filteredQuestions = unit.questions.filter((q) =>
            matchesQuery(q, unit, query)
        );

        if (filteredQuestions.length === 0) {
            return;
        }

        visibleUnits += 1;
        totalMatched += filteredQuestions.length;

        const section = document.createElement("section");
        section.className = "unit-section";
        section.id = "unit-" + unit.id;

        const isCollapsed = !isSearching && collapsedUnits.has(unit.id);
        if (isCollapsed) {
            section.classList.add("collapsed");
        }

        const headerBtn = document.createElement("button");
        headerBtn.type = "button";
        headerBtn.className = "unit-header";
        headerBtn.setAttribute("aria-expanded", String(!isCollapsed));

        const titleGroup = document.createElement("div");
        titleGroup.className = "unit-title-group";
        const heading = document.createElement("h2");
        heading.textContent = unit.name;
        titleGroup.appendChild(heading);

        const meta = document.createElement("div");
        meta.className = "unit-meta";

        const countBadge = document.createElement("span");
        countBadge.className = "unit-count";
        countBadge.textContent =
            filteredQuestions.length === 1
                ? "1 question"
                : filteredQuestions.length + " questions";

        const toggleLabel = document.createElement("span");
        toggleLabel.className = "toggle-label";
        toggleLabel.textContent = isCollapsed ? "Expand" : "Collapse";

        meta.appendChild(countBadge);
        meta.appendChild(toggleLabel);

        headerBtn.appendChild(titleGroup);
        headerBtn.appendChild(meta);

        headerBtn.addEventListener("click", () => {
            if (collapsedUnits.has(unit.id)) {
                collapsedUnits.delete(unit.id);
            } else {
                collapsedUnits.add(unit.id);
            }
            renderQuestionBank();
        });

        const cardsGrid = document.createElement("div");
        cardsGrid.className = "unit-cards";

        filteredQuestions.forEach((question) => {
            const card = document.createElement("article");
            card.className = "question-card";

            const cardTop = document.createElement("div");
            cardTop.className = "card-top";

            const badges = document.createElement("div");
            badges.className = "card-badges";

            const numberBadge = document.createElement("span");
            numberBadge.className = "question-number";
            numberBadge.textContent = "Question " + question.number;

            const unitBadge = document.createElement("span");
            unitBadge.className = "unit-badge";
            unitBadge.textContent = unit.name;

            badges.appendChild(numberBadge);
            badges.appendChild(unitBadge);

            const statementEl = document.createElement("p");
            statementEl.className = "question-text";
            statementEl.textContent = question.statement;

            cardTop.appendChild(badges);
            cardTop.appendChild(statementEl);

            const cardActions = document.createElement("div");
            cardActions.className = "card-actions";

            const downloadLink = document.createElement("a");
            downloadLink.className = "download-btn";
            downloadLink.href = question.file;
            downloadLink.setAttribute("download", question.filename);
            downloadLink.textContent = "Download Solution (.docx)";

            cardActions.appendChild(downloadLink);

            card.appendChild(cardTop);
            card.appendChild(cardActions);
            cardsGrid.appendChild(card);
        });

        section.appendChild(headerBtn);
        section.appendChild(cardsGrid);
        questionBankEl.appendChild(section);
    });

    emptyStateEl.hidden = totalMatched > 0;

    if (isSearching) {
        resultsStatusEl.textContent =
            "Showing " +
            totalMatched +
            (totalMatched === 1 ? " question" : " questions") +
            " across " +
            visibleUnits +
            (visibleUnits === 1 ? " unit" : " units");
    } else {
        resultsStatusEl.textContent = "Showing all 27 assignments across 5 units";
    }
}

searchInputEl.addEventListener("input", renderQuestionBank);

clearSearchBtnEl.addEventListener("click", () => {
    searchInputEl.value = "";
    renderQuestionBank();
    searchInputEl.focus();
});

resetEmptyBtnEl.addEventListener("click", () => {
    searchInputEl.value = "";
    renderQuestionBank();
    searchInputEl.focus();
});

expandAllBtnEl.addEventListener("click", () => {
    collapsedUnits.clear();
    renderQuestionBank();
});

collapseAllBtnEl.addEventListener("click", () => {
    UNITS.forEach((unit) => collapsedUnits.add(unit.id));
    renderQuestionBank();
});

document.querySelectorAll(".unit-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
        const unitId = Number(pill.getAttribute("data-unit"));
        collapsedUnits.delete(unitId);
        renderQuestionBank();
    });
});

renderQuestionBank();
