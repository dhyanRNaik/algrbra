// ==================== Lesson Content ==================== 
const lessonContent = {
    lesson1: {
        title: "Variables & Expressions",
        content: `
            <div class="lesson-detail">
                <h2>Understanding Variables & Algebraic Expressions</h2>
                
                <h3>What is a Variable?</h3>
                <p>A variable is a symbol (usually a letter) that represents an unknown number. The most common variables are x, y, and z. Variables allow us to write general rules and solve problems systematically.</p>
                
                <div class="example-box">
                    <strong>Example:</strong> In the expression "3x + 5", x is the variable. It could represent any number.
                </div>

                <h3>Algebraic Expressions</h3>
                <p>An algebraic expression is a combination of numbers, variables, and operations. Here's how to identify the parts:</p>
                
                <div class="example-box">
                    <strong>Expression: 4x² + 3x - 7</strong><br>
                    • <strong>Terms:</strong> 4x², 3x, -7<br>
                    • <strong>Coefficients:</strong> 4 (for x²), 3 (for x), -7<br>
                    • <strong>Variable:</strong> x<br>
                    • <strong>Constant:</strong> -7
                </div>

                <h3>Evaluating Expressions</h3>
                <p>To evaluate an expression, substitute the given value for the variable and calculate:</p>
                
                <div class="example-box">
                    <strong>Example:</strong> Evaluate 2x + 5 when x = 3<br>
                    2(3) + 5 = 6 + 5 = 11
                </div>

                <h3>Combining Like Terms</h3>
                <p>Like terms have the same variables raised to the same power. You can combine them by adding or subtracting their coefficients.</p>
                
                <div class="example-box">
                    <strong>Simplify: 3x + 2y + 5x - y</strong><br>
                    Group like terms: (3x + 5x) + (2y - y)<br>
                    Result: 8x + y
                </div>

                <h3>Key Concepts to Remember:</h3>
                <ul style="margin-left: 2rem; margin-bottom: 1rem;">
                    <li>Variables are placeholders for unknown values</li>
                    <li>An expression is a mathematical phrase without an equals sign</li>
                    <li>Coefficients are the numbers multiplying variables</li>
                    <li>Like terms can be combined by adding their coefficients</li>
                </ul>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. Evaluate 3x - 2 when x = 4<br>
                    2. Simplify: 5a + 2b - 3a + b<br>
                    3. Identify the coefficient of x in: 7x + 4y - 2<br>
                    <strong>Answers:</strong> 1. 10  2. 2a + 3b  3. 7
                </div>
            </div>
        `
    },
    lesson2: {
        title: "Solving One-Step Equations",
        content: `
            <div class="lesson-detail">
                <h2>Solving One-Step Equations</h2>
                
                <h3>What is an Equation?</h3>
                <p>An equation is a mathematical statement showing that two expressions are equal. It contains an equals sign (=). A one-step equation can be solved by performing just one operation.</p>
                
                <h3>Inverse Operations</h3>
                <p>The key to solving equations is using inverse operations - operations that undo each other:</p>
                
                <div class="example-box">
                    • Addition ↔ Subtraction<br>
                    • Multiplication ↔ Division<br>
                    • Squaring ↔ Square Root
                </div>

                <h3>Type 1: Addition & Subtraction Equations</h3>
                
                <div class="example-box">
                    <strong>Example 1: x + 5 = 12</strong><br>
                    Subtract 5 from both sides: x + 5 - 5 = 12 - 5<br>
                    Solution: x = 7<br><br>
                    <strong>Example 2: x - 3 = 8</strong><br>
                    Add 3 to both sides: x - 3 + 3 = 8 + 3<br>
                    Solution: x = 11
                </div>

                <h3>Type 2: Multiplication & Division Equations</h3>
                
                <div class="example-box">
                    <strong>Example 1: 3x = 15</strong><br>
                    Divide both sides by 3: 3x ÷ 3 = 15 ÷ 3<br>
                    Solution: x = 5<br><br>
                    <strong>Example 2: x/4 = 6</strong><br>
                    Multiply both sides by 4: (x/4) × 4 = 6 × 4<br>
                    Solution: x = 24
                </div>

                <h3>The Golden Rule of Solving Equations</h3>
                <p><strong>Whatever you do to one side of the equation, you must do to the other side to keep it balanced.</strong> Think of an equation like a balanced scale - removing weight from one side means the scale tips, so you must remove the same weight from the other side.</p>

                <h3>Step-by-Step Process:</h3>
                <ul style="margin-left: 2rem; margin-bottom: 1rem;">
                    <li>Identify what operation is being done to the variable</li>
                    <li>Use the inverse operation to undo it</li>
                    <li>Apply the same operation to both sides</li>
                    <li>Simplify to find your solution</li>
                </ul>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. x + 7 = 15<br>
                    2. x - 4 = 9<br>
                    3. 6x = 42<br>
                    4. x/3 = 7<br>
                    <strong>Answers:</strong> 1. x=8  2. x=13  3. x=7  4. x=21
                </div>
            </div>
        `
    },
    lesson3: {
        title: "Two-Step Equations",
        content: `
            <div class="lesson-detail">
                <h2>Solving Two-Step Equations</h2>
                
                <h3>Introduction to Two-Step Equations</h3>
                <p>A two-step equation requires two operations to solve. We solve them by undoing operations in reverse order - first undo addition/subtraction, then undo multiplication/division (this is the opposite of order of operations).</p>
                
                <h3>The Strategy</h3>
                <div class="example-box">
                    <strong>Remember: UNDO in REVERSE order</strong><br>
                    1. First: Add or Subtract<br>
                    2. Second: Multiply or Divide
                </div>

                <h3>Example 1: 2x + 3 = 11</h3>
                <div class="example-box">
                    Step 1: Subtract 3 from both sides<br>
                    2x + 3 - 3 = 11 - 3<br>
                    2x = 8<br><br>
                    Step 2: Divide both sides by 2<br>
                    2x ÷ 2 = 8 ÷ 2<br>
                    <strong>Solution: x = 4</strong><br><br>
                    Check: 2(4) + 3 = 8 + 3 = 11 ✓
                </div>

                <h3>Example 2: 3x - 5 = 16</h3>
                <div class="example-box">
                    Step 1: Add 5 to both sides<br>
                    3x - 5 + 5 = 16 + 5<br>
                    3x = 21<br><br>
                    Step 2: Divide both sides by 3<br>
                    3x ÷ 3 = 21 ÷ 3<br>
                    <strong>Solution: x = 7</strong><br><br>
                    Check: 3(7) - 5 = 21 - 5 = 16 ✓
                </div>

                <h3>Example 3: x/2 + 4 = 9</h3>
                <div class="example-box">
                    Step 1: Subtract 4 from both sides<br>
                    x/2 + 4 - 4 = 9 - 4<br>
                    x/2 = 5<br><br>
                    Step 2: Multiply both sides by 2<br>
                    (x/2) × 2 = 5 × 2<br>
                    <strong>Solution: x = 10</strong><br><br>
                    Check: 10/2 + 4 = 5 + 4 = 9 ✓
                </div>

                <h3>Always Check Your Answer!</h3>
                <p>Substitute your solution back into the original equation to verify it's correct.</p>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. 2x + 5 = 13<br>
                    2. 4x - 3 = 13<br>
                    3. x/2 - 1 = 4<br>
                    4. 5x + 2 = 22<br>
                    <strong>Answers:</strong> 1. x=4  2. x=4  3. x=10  4. x=4
                </div>
            </div>
        `
    },
    lesson4: {
        title: "Linear Equations & Inequalities",
        content: `
            <div class="lesson-detail">
                <h2>Linear Equations & Inequalities</h2>
                
                <h3>Linear Equations in One Variable</h3>
                <p>A linear equation in one variable can always be written in the form ax + b = c. We already know how to solve these!</p>
                
                <div class="example-box">
                    <strong>Example: 3x + 7 = 16</strong><br>
                    3x = 16 - 7 = 9<br>
                    x = 3
                </div>

                <h3>Linear Equations in Two Variables</h3>
                <p>These equations have the form ax + by = c and create a straight line when graphed.</p>
                
                <div class="example-box">
                    <strong>Example: 2x + y = 8</strong><br>
                    We can solve for y: y = 8 - 2x<br>
                    Or solve for x: x = (8 - y)/2
                </div>

                <h3>Inequalities</h3>
                <p>Inequalities show that two expressions are NOT equal. They use these symbols:</p>
                
                <div class="example-box">
                    • &lt; (less than)<br>
                    • &gt; (greater than)<br>
                    • ≤ (less than or equal to)<br>
                    • ≥ (greater than or equal to)
                </div>

                <h3>Solving Inequalities</h3>
                <p>Solve inequalities like equations, BUT remember: when you multiply or divide by a negative number, flip the inequality sign!</p>
                
                <div class="example-box">
                    <strong>Example 1: x + 3 &lt; 10</strong><br>
                    x &lt; 7<br><br>
                    <strong>Example 2: 2x ≥ 8</strong><br>
                    x ≥ 4<br><br>
                    <strong>Example 3: -3x &lt; 12</strong><br>
                    Divide by -3 (flip the sign!)<br>
                    x &gt; -4
                </div>

                <h3>Graphing Inequalities on a Number Line</h3>
                <p>Use an open circle (○) for &lt; or &gt;, and a closed circle (●) for ≤ or ≥.</p>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. x - 5 &lt; 3<br>
                    2. 2x ≥ 10<br>
                    3. -x &lt; 4<br>
                    4. 3x + 1 ≤ 10<br>
                    <strong>Answers:</strong> 1. x&lt;8  2. x≥5  3. x&gt;-4  4. x≤3
                </div>
            </div>
        `
    },
    lesson5: {
        title: "Polynomials & Operations",
        content: `
            <div class="lesson-detail">
                <h2>Polynomials & Operations</h2>
                
                <h3>What is a Polynomial?</h3>
                <p>A polynomial is an expression made up of terms, where each term has a coefficient and a variable with a whole number exponent.</p>
                
                <div class="example-box">
                    <strong>Examples of polynomials:</strong><br>
                    • 3x² + 2x - 5<br>
                    • x³ - 4x + 1<br>
                    • 5x + 3
                </div>

                <h3>Degree of a Polynomial</h3>
                <p>The degree is the highest exponent of the variable.</p>
                
                <div class="example-box">
                    • 3x² + 2x - 5 has degree 2 (quadratic)<br>
                    • x³ - 4x + 1 has degree 3 (cubic)<br>
                    • 5x + 3 has degree 1 (linear)
                </div>

                <h3>Adding Polynomials</h3>
                <p>Combine like terms (terms with the same variables and exponents).</p>
                
                <div class="example-box">
                    <strong>Example: (3x² + 2x - 5) + (x² - 3x + 2)</strong><br>
                    Group like terms: 3x² + x² + 2x - 3x - 5 + 2<br>
                    <strong>Result: 4x² - x - 3</strong>
                </div>

                <h3>Subtracting Polynomials</h3>
                <p>Distribute the negative sign, then combine like terms.</p>
                
                <div class="example-box">
                    <strong>Example: (3x² + 2x - 5) - (x² - 3x + 2)</strong><br>
                    Distribute negative: 3x² + 2x - 5 - x² + 3x - 2<br>
                    Combine like terms: 3x² - x² + 2x + 3x - 5 - 2<br>
                    <strong>Result: 2x² + 5x - 7</strong>
                </div>

                <h3>Multiplying Polynomials</h3>
                <p>Use the distributive property (FOIL for binomials).</p>
                
                <div class="example-box">
                    <strong>Example (binomials): (x + 2)(x + 3)</strong><br>
                    F: x · x = x²<br>
                    O: x · 3 = 3x<br>
                    I: 2 · x = 2x<br>
                    L: 2 · 3 = 6<br>
                    <strong>Result: x² + 5x + 6</strong>
                </div>

                <h3>Dividing Polynomials</h3>
                <p>Use polynomial long division or synthetic division.</p>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. (2x² + 3x - 1) + (x² - 2x + 5)<br>
                    2. (4x² + x - 2) - (2x² - 3x + 1)<br>
                    3. (x + 3)(x + 4)<br>
                    <strong>Answers:</strong> 1. 3x²+x+4  2. 2x²+4x-3  3. x²+7x+12
                </div>
            </div>
        `
    },
    lesson6: {
        title: "Factoring Techniques",
        content: `
            <div class="lesson-detail">
                <h2>Factoring Techniques</h2>
                
                <h3>What is Factoring?</h3>
                <p>Factoring is finding what to multiply to get an expression. It's the reverse of distributing.</p>
                
                <h3>Greatest Common Factor (GCF)</h3>
                <p>Find the largest expression that divides into all terms.</p>
                
                <div class="example-box">
                    <strong>Example: 6x² + 9x</strong><br>
                    GCF is 3x<br>
                    <strong>Factored: 3x(2x + 3)</strong>
                </div>

                <h3>Difference of Squares</h3>
                <p>Pattern: a² - b² = (a + b)(a - b)</p>
                
                <div class="example-box">
                    <strong>Example: x² - 9 = x² - 3²</strong><br>
                    <strong>Factored: (x + 3)(x - 3)</strong>
                </div>

                <h3>Trinomials (ax² + bx + c)</h3>
                <p>Find two numbers that multiply to give ac and add to give b.</p>
                
                <div class="example-box">
                    <strong>Example: x² + 5x + 6</strong><br>
                    Need two numbers: multiply to 6, add to 5 → 2 and 3<br>
                    <strong>Factored: (x + 2)(x + 3)</strong>
                </div>

                <h3>Perfect Square Trinomials</h3>
                <p>Pattern: a² + 2ab + b² = (a + b)²</p>
                
                <div class="example-box">
                    <strong>Example: x² + 6x + 9</strong><br>
                    This is x² + 2(3)x + 3²<br>
                    <strong>Factored: (x + 3)²</strong>
                </div>

                <h3>Grouping</h3>
                <p>Group terms in pairs and factor out the GCF from each pair.</p>
                
                <div class="example-box">
                    <strong>Example: 2x³ + 4x² + 3x + 6</strong><br>
                    Group: (2x³ + 4x²) + (3x + 6)<br>
                    Factor: 2x²(x + 2) + 3(x + 2)<br>
                    <strong>Factored: (2x² + 3)(x + 2)</strong>
                </div>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. 3x² - 3<br>
                    2. x² - 16<br>
                    3. x² + 7x + 12<br>
                    4. x² - 6x + 9<br>
                    <strong>Answers:</strong> 1. 3(x²-1)  2. (x+4)(x-4)  3. (x+3)(x+4)  4. (x-3)²
                </div>
            </div>
        `
    },
    lesson7: {
        title: "Quadratic Equations",
        content: `
            <div class="lesson-detail">
                <h2>Solving Quadratic Equations</h2>
                
                <h3>What is a Quadratic Equation?</h3>
                <p>A quadratic equation has the form ax² + bx + c = 0, where a ≠ 0.</p>

                <h3>Method 1: Factoring</h3>
                <div class="example-box">
                    <strong>Example: x² + 5x + 6 = 0</strong><br>
                    Factor: (x + 2)(x + 3) = 0<br>
                    Set each factor to zero: x + 2 = 0 or x + 3 = 0<br>
                    <strong>Solutions: x = -2 or x = -3</strong>
                </div>

                <h3>Method 2: Square Root Method</h3>
                <p>Use when the equation is in the form (x - h)² = k</p>
                
                <div class="example-box">
                    <strong>Example: (x - 3)² = 16</strong><br>
                    Take square root: x - 3 = ±4<br>
                    x = 3 + 4 = 7 or x = 3 - 4 = -1<br>
                    <strong>Solutions: x = 7 or x = -1</strong>
                </div>

                <h3>Method 3: Quadratic Formula</h3>
                <p>For ax² + bx + c = 0:</p>
                <div class="code-block">x = [-b ± √(b² - 4ac)] / 2a</div>
                
                <div class="example-box">
                    <strong>Example: 2x² + 3x - 2 = 0</strong><br>
                    a = 2, b = 3, c = -2<br>
                    Discriminant: 3² - 4(2)(-2) = 9 + 16 = 25<br>
                    x = [-3 ± √25] / 4 = [-3 ± 5] / 4<br>
                    x = 2/4 = 1/2 or x = -8/4 = -2<br>
                    <strong>Solutions: x = 1/2 or x = -2</strong>
                </div>

                <h3>The Discriminant</h3>
                <p>The value b² - 4ac tells us about the solutions:</p>
                <div class="example-box">
                    • If b² - 4ac > 0: Two real solutions<br>
                    • If b² - 4ac = 0: One real solution<br>
                    • If b² - 4ac < 0: No real solutions (complex solutions)
                </div>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. x² - 5x + 6 = 0<br>
                    2. x² - 9 = 0<br>
                    3. x² + 2x - 15 = 0<br>
                    <strong>Answers:</strong> 1. x=2,3  2. x=±3  3. x=-5,3
                </div>
            </div>
        `
    },
    lesson8: {
        title: "Systems of Equations",
        content: `
            <div class="lesson-detail">
                <h2>Solving Systems of Equations</h2>
                
                <h3>What is a System of Equations?</h3>
                <p>A system consists of two or more equations with the same variables. A solution satisfies all equations.</p>

                <h3>Method 1: Substitution</h3>
                <div class="example-box">
                    <strong>System:</strong> x + y = 5 and 2x - y = 4<br><br>
                    Step 1: Solve first equation for x: x = 5 - y<br>
                    Step 2: Substitute into second: 2(5 - y) - y = 4<br>
                    10 - 2y - y = 4<br>
                    10 - 3y = 4<br>
                    y = 2<br><br>
                    Step 3: Find x: x = 5 - 2 = 3<br>
                    <strong>Solution: (3, 2)</strong>
                </div>

                <h3>Method 2: Elimination</h3>
                <div class="example-box">
                    <strong>System:</strong> 2x + y = 7 and x - y = 2<br><br>
                    Add equations to eliminate y:<br>
                    (2x + y) + (x - y) = 7 + 2<br>
                    3x = 9<br>
                    x = 3<br><br>
                    Substitute: 3 - y = 2, so y = 1<br>
                    <strong>Solution: (3, 1)</strong>
                </div>

                <h3>Method 3: Matrices</h3>
                <p>For larger systems, use matrices with Gaussian elimination or Cramer's rule.</p>

                <h3>Types of Solutions</h3>
                <div class="example-box">
                    • <strong>One Solution:</strong> Lines intersect at one point<br>
                    • <strong>No Solution:</strong> Lines are parallel (inconsistent)<br>
                    • <strong>Infinite Solutions:</strong> Lines are the same (dependent)
                </div>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. y = 2x and x + y = 9<br>
                    2. x + y = 4 and x - y = 2<br>
                    3. 3x + y = 7 and x + 2y = 5<br>
                    <strong>Answers:</strong> 1. (3,6)  2. (3,1)  3. (9/5, 8/5)
                </div>
            </div>
        `
    },
    lesson9: {
        title: "Exponentials & Logarithms",
        content: `
            <div class="lesson-detail">
                <h2>Exponential Functions & Logarithms</h2>
                
                <h3>Exponential Functions</h3>
                <p>An exponential function has the form f(x) = a·bˣ, where b > 0 and b ≠ 1.</p>
                
                <div class="example-box">
                    <strong>Examples:</strong><br>
                    • f(x) = 2ˣ (exponential growth)<br>
                    • f(x) = (1/2)ˣ (exponential decay)<br>
                    • f(x) = 3·2ˣ (scaled exponential)
                </div>

                <h3>Properties of Exponents</h3>
                <div class="example-box">
                    • aᵐ · aⁿ = aᵐ⁺ⁿ<br>
                    • aᵐ / aⁿ = aᵐ⁻ⁿ<br>
                    • (aᵐ)ⁿ = aᵐⁿ<br>
                    • (ab)ᵐ = aᵐbᵐ<br>
                    • a⁰ = 1<br>
                    • a⁻ⁿ = 1/aⁿ
                </div>

                <h3>Logarithms</h3>
                <p>A logarithm is the inverse of an exponential. If bˣ = y, then logₐ(y) = x.</p>
                
                <div class="example-box">
                    <strong>Example:</strong> 2³ = 8, so log₂(8) = 3<br>
                    In words: "log base 2 of 8 equals 3"
                </div>

                <h3>Common Logarithms</h3>
                <div class="example-box">
                    • <strong>Common log (log):</strong> base 10<br>
                    • <strong>Natural log (ln):</strong> base e ≈ 2.718
                </div>

                <h3>Properties of Logarithms</h3>
                <div class="example-box">
                    • log(xy) = log(x) + log(y)<br>
                    • log(x/y) = log(x) - log(y)<br>
                    • log(xⁿ) = n·log(x)<br>
                    • logₐ(a) = 1<br>
                    • logₐ(1) = 0
                </div>

                <h3>Solving Exponential Equations</h3>
                <div class="example-box">
                    <strong>Example: 2ˣ = 16</strong><br>
                    Take log of both sides: log(2ˣ) = log(16)<br>
                    x·log(2) = log(16)<br>
                    x = log(16)/log(2) = 4
                </div>

                <h3>Solving Logarithmic Equations</h3>
                <div class="example-box">
                    <strong>Example: log₂(x) = 3</strong><br>
                    Convert to exponential: 2³ = x<br>
                    <strong>Solution: x = 8</strong>
                </div>

                <h3>Practice Problems:</h3>
                <div class="example-box">
                    1. Simplify: 2³ · 2²<br>
                    2. Find x: 3ˣ = 27<br>
                    3. Convert to exponential: log₅(x) = 2<br>
                    4. Solve: log(x) = 2<br>
                    <strong>Answers:</strong> 1. 2⁵=32  2. x=3  3. x=25  4. x=100
                </div>
            </div>
        `
    }
};

// ==================== Quiz Questions ====================
const quizQuestions = [
    {
        question: "Evaluate 3x + 5 when x = 2",
        options: ["8", "11", "13", "6"],
        correct: 1
    },
    {
        question: "Simplify: 2x + 3y - x + 2y",
        options: ["x + 5y", "3x + y", "x + y", "3x + 5y"],
        correct: 0
    },
    {
        question: "Solve: x + 5 = 12",
        options: ["7", "17", "6", "8"],
        correct: 0
    },
    {
        question: "Factor: x² - 9",
        options: ["(x-3)(x+3)", "(x-3)(x-3)", "(x+3)(x+3)", "x(x-9)"],
        correct: 0
    },
    {
        question: "Solve: 2x - 3 = 7",
        options: ["2", "4", "5", "10"],
        correct: 2
    }
];

let currentQuestion = 0;
let userAnswers = [];
let quizStarted = false;

// ==================== Navigation Functions ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== Mobile Menu ====================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.style.display = 'none';
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Initialize quiz
    displayQuestion();
});

// ==================== Lesson Modal Functions ====================
function openLesson(lessonId) {
    const modal = document.getElementById('lessonModal');
    const lessonDiv = document.getElementById('lessonContent');
    
    if (lessonContent[lessonId]) {
        lessonDiv.innerHTML = lessonContent[lessonId].content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

const closeModal = document.querySelector('.close');
const modal = document.getElementById('lessonModal');

if (closeModal) {
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ==================== Tab Switching ====================
function switchTab(tabName) {
    // Hide all solver tabs
    const tabs = document.querySelectorAll('.solver-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Update button styles
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function switchTheoryTab(tabName) {
    const buttons = document.querySelectorAll('.theory-tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    displayTheoryContent(tabName);
}

// ==================== Comprehensive Algebra Theory ====================
const theoryContent = {
    fundamentals: {
        title: "Algebraic Fundamentals",
        content: `
            <h3>Numbers and Sets</h3>
            <p>Understanding the different types of numbers is crucial:</p>
            <ul>
                <li><strong>Natural Numbers:</strong> 1, 2, 3, 4, ... (positive whole numbers)</li>
                <li><strong>Whole Numbers:</strong> 0, 1, 2, 3, ... (natural numbers + zero)</li>
                <li><strong>Integers:</strong> ..., -2, -1, 0, 1, 2, ... (whole numbers + negatives)</li>
                <li><strong>Rational Numbers:</strong> Fractions like 1/2, 3/4 (can be expressed as p/q)</li>
                <li><strong>Irrational Numbers:</strong> π, √2, e (cannot be expressed as fractions)</li>
                <li><strong>Real Numbers:</strong> All rational and irrational numbers</li>
                <li><strong>Complex Numbers:</strong> Numbers with imaginary parts (a + bi)</li>
            </ul>

            <h3>Order of Operations (PEMDAS)</h3>
            <p>Always follow this order when solving expressions:</p>
            <ul>
                <li><strong>P</strong>arentheses - Solve what's in brackets first</li>
                <li><strong>E</strong>xponents - Calculate powers and roots</li>
                <li><strong>M</strong>ultiplication & <strong>D</strong>ivision - Left to right</li>
                <li><strong>A</strong>ddition & <strong>S</strong>ubtraction - Left to right</li>
            </ul>

            <h3>Properties of Real Numbers</h3>
            <ul>
                <li><strong>Commutative Property:</strong> a + b = b + a; ab = ba</li>
                <li><strong>Associative Property:</strong> (a + b) + c = a + (b + c)</li>
                <li><strong>Distributive Property:</strong> a(b + c) = ab + ac</li>
                <li><strong>Identity Property:</strong> a + 0 = a; a × 1 = a</li>
                <li><strong>Inverse Property:</strong> a + (-a) = 0; a × (1/a) = 1</li>
                <li><strong>Closure Property:</strong> Sum and product of reals are real</li>
            </ul>
        `
    },
    equations: {
        title: "Solving Equations & Inequalities",
        content: `
            <h3>Linear Equations in One Variable</h3>
            <p><strong>Standard form:</strong> ax + b = c</p>
            <p>Solution steps:</p>
            <ul>
                <li>Subtract b from both sides: ax = c - b</li>
                <li>Divide by a: x = (c - b)/a</li>
            </ul>

            <h3>Quadratic Equations</h3>
            <p><strong>Standard form:</strong> ax² + bx + c = 0 (where a ≠ 0)</p>
            <p><strong>Quadratic Formula:</strong> x = [-b ± √(b² - 4ac)] / 2a</p>
            <p>The discriminant (Δ = b² - 4ac) determines the nature of solutions:</p>
            <ul>
                <li>If Δ > 0: Two distinct real solutions</li>
                <li>If Δ = 0: One repeated real solution</li>
                <li>If Δ < 0: Two complex conjugate solutions</li>
            </ul>

            <h3>Solving Inequalities</h3>
            <p>Rules for solving inequalities (similar to equations):</p>
            <ul>
                <li>Add or subtract the same number from both sides</li>
                <li>Multiply or divide by positive numbers (inequality sign stays)</li>
                <li><strong>⚠️ IMPORTANT:</strong> When multiplying/dividing by negative numbers, FLIP the inequality sign</li>
                <li>Graph solutions on a number line</li>
            </ul>

            <h3>Systems of Equations</h3>
            <p><strong>2×2 System:</strong></p>
            <ul>
                <li>a₁x + b₁y = c₁</li>
                <li>a₂x + b₂y = c₂</li>
            </ul>
            <p>Methods to solve:</p>
            <ul>
                <li><strong>Substitution:</strong> Solve one equation for a variable, substitute into the other</li>
                <li><strong>Elimination:</strong> Multiply equations to eliminate a variable, then add/subtract</li>
                <li><strong>Matrices:</strong> Use Cramer's rule or Gaussian elimination for larger systems</li>
            </ul>
        `
    },
    functions: {
        title: "Functions and Graphs",
        content: `
            <h3>Function Basics</h3>
            <p>A <strong>function</strong> is a relationship where each input has exactly one output.</p>
            <p><strong>Notation:</strong> f(x) means "f of x" or "the function f evaluated at x"</p>
            <ul>
                <li><strong>Domain:</strong> All possible input values (x-values)</li>
                <li><strong>Range:</strong> All possible output values (y-values)</li>
                <li><strong>Vertical Line Test:</strong> A graph is a function if no vertical line intersects it more than once</li>
            </ul>

            <h3>Linear Functions</h3>
            <p><strong>Form:</strong> f(x) = mx + b or y = mx + b</p>
            <ul>
                <li><strong>m</strong> = slope (rate of change)</li>
                <li><strong>b</strong> = y-intercept (where the line crosses the y-axis)</li>
                <li><strong>Slope formula:</strong> m = (y₂ - y₁)/(x₂ - x₁)</li>
            </ul>

            <h3>Quadratic Functions</h3>
            <p><strong>Form:</strong> f(x) = ax² + bx + c</p>
            <ul>
                <li>Creates a parabola (U-shaped curve)</li>
                <li>Vertex: (-b/2a, f(-b/2a)) - the turning point</li>
                <li>Axis of symmetry: x = -b/2a</li>
                <li>If a > 0: opens upward; if a < 0: opens downward</li>
            </ul>

            <h3>Polynomial Functions</h3>
            <p><strong>General form:</strong> f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀</p>
            <ul>
                <li><strong>Degree:</strong> Highest power of x</li>
                <li><strong>Leading coefficient:</strong> The coefficient of the highest degree term</li>
                <li>Degree 1: Linear; Degree 2: Quadratic; Degree 3: Cubic; Degree 4: Quartic</li>
            </ul>

            <h3>Exponential and Logarithmic Functions</h3>
            <p><strong>Exponential:</strong> f(x) = a·bˣ</p>
            <ul>
                <li>b is the base (must be positive, b ≠ 1)</li>
                <li>Growth if b > 1; Decay if 0 < b < 1</li>
            </ul>
            <p><strong>Logarithmic:</strong> f(x) = logₐ(x) (inverse of exponential)</p>
            <ul>
                <li>If bˣ = y, then logₐ(y) = x</li>
                <li>Common log: log₁₀(x); Natural log: ln(x) = logₑ(x)</li>
            </ul>
        `
    },
    advanced: {
        title: "Advanced Algebra Topics",
        content: `
            <h3>Matrix Algebra</h3>
            <p>Matrices are rectangular arrays of numbers.</p>
            <ul>
                <li><strong>Matrix Addition/Subtraction:</strong> Add/subtract corresponding elements</li>
                <li><strong>Matrix Multiplication:</strong> More complex - (row × column) operation</li>
                <li><strong>Determinant:</strong> A scalar value computed from a square matrix</li>
                <li><strong>Inverse Matrix:</strong> If A·A⁻¹ = I (identity matrix)</li>
                <li>Used to solve large systems of equations</li>
            </ul>

            <h3>Sequences and Series</h3>
            <p><strong>Arithmetic Sequence:</strong> Constant difference between consecutive terms</p>
            <ul>
                <li>General term: aₙ = a₁ + (n-1)d</li>
                <li>Sum: Sₙ = n(a₁ + aₙ)/2</li>
            </ul>
            <p><strong>Geometric Sequence:</strong> Constant ratio between consecutive terms</p>
            <ul>
                <li>General term: aₙ = a₁·rⁿ⁻¹</li>
                <li>Sum: Sₙ = a₁(1 - rⁿ)/(1 - r) for r ≠ 1</li>
            </ul>

            <h3>Complex Numbers</h3>
            <p>Numbers of the form a + bi where i² = -1</p>
            <ul>
                <li><strong>Real part:</strong> a; <strong>Imaginary part:</strong> b</li>
                <li><strong>Addition:</strong> (a + bi) + (c + di) = (a+c) + (b+d)i</li>
                <li><strong>Multiplication:</strong> (a + bi)(c + di) = (ac - bd) + (ad + bc)i</li>
                <li><strong>Complex conjugate:</strong> a + bi → a - bi</li>
            </ul>

            <h3>Rational Expressions</h3>
            <p>Fractions with polynomials in numerator and denominator</p>
            <ul>
                <li><strong>Simplify:</strong> Factor and cancel common terms</li>
                <li><strong>Add/Subtract:</strong> Find common denominator, then combine</li>
                <li><strong>Multiply:</strong> (A/B)·(C/D) = AC/BD</li>
                <li><strong>Divide:</strong> (A/B)÷(C/D) = (A/B)·(D/C)</li>
                <li><strong>Partial Fractions:</strong> Decompose complex fractions into simpler parts</li>
            </ul>

            <h3>Conic Sections</h3>
            <ul>
                <li><strong>Circle:</strong> (x - h)² + (y - k)² = r² (center at h,k, radius r)</li>
                <li><strong>Ellipse:</strong> (x²/a²) + (y²/b²) = 1</li>
                <li><strong>Hyperbola:</strong> (x²/a²) - (y²/b²) = 1</li>
                <li><strong>Parabola:</strong> y = ax² + bx + c (already covered in quadratics)</li>
            </ul>
        `
    }
};

function displayTheoryContent(category) {
    const content = document.getElementById('theory-content');
    const theory = theoryContent[category];
    
    if (theory) {
        content.innerHTML = `
            <h2>${theory.title}</h2>
            ${theory.content}
        `;
        content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ==================== Advanced Equation Solvers ====================
function solveLinear() {
    const a = parseFloat(document.getElementById('linearA').value);
    const b = parseFloat(document.getElementById('linearB').value);
    const c = parseFloat(document.getElementById('linearC').value);
    const output = document.getElementById('linearOutput');
    
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        output.innerHTML = '<span style="color: #ef4444;">Please enter all values</span>';
        output.classList.add('show');
        return;
    }
    
    if (a === 0) {
        if (b === c) {
            output.innerHTML = '<strong style="color: #10b981;">Infinite Solutions</strong> - This equation is always true';
        } else {
            output.innerHTML = '<strong style="color: #ef4444;">No Solution</strong> - This equation is never true';
        }
    } else {
        const x = (c - b) / a;
        output.innerHTML = `
            <strong style="color: #10b981;">Solution:</strong><br>
            ax + b = c<br>
            ${a}x + ${b} = ${c}<br>
            ${a}x = ${c - b}<br>
            <strong>x = ${x.toFixed(6)}</strong><br>
            <span style="font-size: 0.9rem; color: var(--text-light);">
                Verification: ${a} × ${x.toFixed(4)} + ${b} = ${(a * x + b).toFixed(4)} ✓
            </span>
        `;
    }
    output.classList.add('show');
}

function solveQuadratic() {
    const a = parseFloat(document.getElementById('quadA').value);
    const b = parseFloat(document.getElementById('quadB').value);
    const c = parseFloat(document.getElementById('quadC').value);
    const output = document.getElementById('quadOutput');
    
    if (isNaN(a) || isNaN(b) || isNaN(c) || a === 0) {
        output.innerHTML = '<span style="color: #ef4444;">Please enter valid coefficients (a cannot be 0)</span>';
        output.classList.add('show');
        return;
    }
    
    const discriminant = b * b - 4 * a * c;
    const sqrtDisc = Math.sqrt(Math.abs(discriminant));
    
    let result = `
        <strong style="color: #06b6d4;">Quadratic Equation: ${a}x² + ${b}x + ${c} = 0</strong><br>
        <strong>Using Quadratic Formula:</strong> x = [-b ± √(b² - 4ac)] / 2a<br><br>
        <strong>Discriminant (Δ):</strong> ${discriminant.toFixed(4)}<br>
    `;
    
    if (discriminant > 0) {
        const x1 = (-b + sqrtDisc) / (2 * a);
        const x2 = (-b - sqrtDisc) / (2 * a);
        result += `
            <span style="color: #10b981;"><strong>Two Real Solutions:</strong></span><br>
            x₁ = ${x1.toFixed(6)}<br>
            x₂ = ${x2.toFixed(6)}
        `;
    } else if (discriminant === 0) {
        const x = -b / (2 * a);
        result += `
            <span style="color: #f59e0b;"><strong>One Repeated Real Solution:</strong></span><br>
            x = ${x.toFixed(6)}
        `;
    } else {
        const realPart = (-b / (2 * a)).toFixed(6);
        const imagPart = (sqrtDisc / (2 * a)).toFixed(6);
        result += `
            <span style="color: #ef4444;"><strong>Two Complex Conjugate Solutions:</strong></span><br>
            x₁ = ${realPart} + ${imagPart}i<br>
            x₂ = ${realPart} - ${imagPart}i
        `;
    }
    
    output.innerHTML = result;
    output.classList.add('show');
}

function solvePolynomial() {
    const input = document.getElementById('polyInput').value;
    const output = document.getElementById('polyOutput');
    
    if (!input.trim()) {
        output.innerHTML = '<span style="color: #ef4444;">Please enter a polynomial equation</span>';
        output.classList.add('show');
        return;
    }
    
    output.innerHTML = `
        <strong style="color: #06b6d4;">Polynomial Analysis:</strong><br><br>
        <strong>Equation:</strong> ${input}<br><br>
        <strong>Analysis:</strong><br>
        For polynomials of degree 3 or higher, we use numerical methods or special techniques.<br><br>
        <strong>Suggestions:</strong>
        <ul style="margin-left: 1rem;">
            <li>Try factoring by grouping</li>
            <li>Use the Rational Root Theorem to find possible rational roots</li>
            <li>Apply synthetic division</li>
            <li>For degree 5+, use numerical approximation methods</li>
        </ul>
        <strong>Common Patterns:</strong>
        <ul style="margin-left: 1rem;">
            <li>a³ + b³ = (a + b)(a² - ab + b²)</li>
            <li>a³ - b³ = (a - b)(a² + ab + b²)</li>
            <li>Check for common factors first</li>
        </ul>
    `;
    output.classList.add('show');
}

function solveSystem() {
    const a1 = parseFloat(document.getElementById('sys1a').value);
    const b1 = parseFloat(document.getElementById('sys1b').value);
    const c1 = parseFloat(document.getElementById('sys1c').value);
    const a2 = parseFloat(document.getElementById('sys2a').value);
    const b2 = parseFloat(document.getElementById('sys2b').value);
    const c2 = parseFloat(document.getElementById('sys2c').value);
    const output = document.getElementById('sysOutput');
    
    if (isNaN(a1) || isNaN(b1) || isNaN(c1) || isNaN(a2) || isNaN(b2) || isNaN(c2)) {
        output.innerHTML = '<span style="color: #ef4444;">Please enter all values</span>';
        output.classList.add('show');
        return;
    }
    
    // Using Cramer's rule
    const det = a1 * b2 - a2 * b1;
    
    if (det === 0) {
        output.innerHTML = `
            <strong style="color: #f59e0b;">No Unique Solution or Infinite Solutions</strong><br>
            The determinant is 0, meaning the lines are either parallel or identical.
        `;
    } else {
        const x = (c1 * b2 - c2 * b1) / det;
        const y = (a1 * c2 - a2 * c1) / det;
        
        output.innerHTML = `
            <strong style="color: #10b981;">Solution Using Cramer's Rule:</strong><br>
            <strong>System:</strong><br>
            ${a1}x + ${b1}y = ${c1}<br>
            ${a2}x + ${b2}y = ${c2}<br><br>
            <strong>Solution:</strong><br>
            <strong>x = ${x.toFixed(6)}</strong><br>
            <strong>y = ${y.toFixed(6)}</strong><br><br>
            <span style="font-size: 0.9rem; color: var(--text-light);">
                Verification:<br>
                Eq1: ${a1}(${x.toFixed(4)}) + ${b1}(${y.toFixed(4)}) = ${(a1 * x + b1 * y).toFixed(4)} ≈ ${c1} ✓<br>
                Eq2: ${a2}(${x.toFixed(4)}) + ${b2}(${y.toFixed(4)}) = ${(a2 * x + b2 * y).toFixed(4)} ≈ ${c2} ✓
            </span>
        `;
    }
    output.classList.add('show');
}

// ==================== Original Solver Functions ====================
function solveEquation() {
    // Deprecated - kept for backward compatibility
    alert('Please use the advanced solvers in the tabs above!');
}

function basicCalc() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operation = document.getElementById('operation').value;
    const output = document.getElementById('calcOutput');
    
    if (isNaN(num1) || isNaN(num2)) {
        output.innerHTML = 'Please enter valid numbers';
        output.classList.add('show');
        return;
    }

    let result;
    let expression = `${num1} ${operation} ${num2}`;

    switch(operation) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            expression = `${num1} × ${num2}`;
            break;
        case '/':
            if (num2 === 0) {
                output.innerHTML = 'Cannot divide by zero!';
                output.classList.add('show');
                return;
            }
            result = num1 / num2;
            expression = `${num1} ÷ ${num2}`;
            break;
        case '^':
            result = Math.pow(num1, num2);
            expression = `${num1}^${num2}`;
            break;
        default:
            result = 0;
    }

    output.innerHTML = `<strong>${expression} = ${result.toFixed(4)}</strong>`;
    output.classList.add('show');
}

// ==================== Quiz Functions ====================
function displayQuestion() {
    if (!quizStarted) return;
    
    const quizContent = document.getElementById('quizContent');
    const question = quizQuestions[currentQuestion];
    
    let optionsHTML = '';
    question.options.forEach((option, index) => {
        const checked = userAnswers[currentQuestion] === index ? 'checked' : '';
        optionsHTML += `
            <label class="option-input-wrapper" style="display: block; margin: 0.5rem 0;">
                <input type="radio" name="option" value="${index}" ${checked} class="option-input">
                <span class="option-label" style="display: inline-block; width: 100%; padding: 0.8rem; background: #f1f5f9; border-radius: 8px; border: 2px solid transparent; cursor: pointer;">
                    ${option}
                </span>
            </label>
        `;
    });

    quizContent.innerHTML = `
        <div class="quiz-question">
            <h3>${question.question}</h3>
            <div class="quiz-options">
                ${optionsHTML}
            </div>
        </div>
    `;

    // Add event listeners to radio buttons
    const radioButtons = document.querySelectorAll('.option-input');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            userAnswers[currentQuestion] = parseInt(this.value);
            updateLabels();
        });
    });

    updateLabels();
    updateButtons();
    updateProgress();
}

function updateLabels() {
    const labels = document.querySelectorAll('.option-label');
    const radios = document.querySelectorAll('.option-input');
    
    labels.forEach((label, index) => {
        if (radios[index].checked) {
            label.style.background = '#e0e7ff';
            label.style.borderColor = '#6366f1';
        } else {
            label.style.background = '#f1f5f9';
            label.style.borderColor = 'transparent';
        }
    });
}

function updateButtons() {
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    
    if (currentQuestion === quizQuestions.length - 1) {
        document.getElementById('nextBtn').style.display = 'none';
        document.getElementById('submitBtn').style.display = 'inline-block';
    } else {
        document.getElementById('nextBtn').style.display = 'inline-block';
        document.getElementById('submitBtn').style.display = 'none';
    }
}

function updateProgress() {
    const total = quizQuestions.length;
    const percentage = ((currentQuestion + 1) / total) * 100;
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('questionNum').textContent = currentQuestion + 1;
}

function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function submitQuiz() {
    let correctCount = 0;
    
    userAnswers.forEach((answer, index) => {
        if (answer === quizQuestions[index].correct) {
            correctCount++;
        }
    });

    const percentage = (correctCount / quizQuestions.length) * 100;
    const results = document.getElementById('quizResults');
    const quizContainer = document.querySelector('.quiz-container');
    
    let feedback = '';
    if (percentage === 100) {
        feedback = '🏆 Perfect Score! You are an algebra master!';
    } else if (percentage >= 80) {
        feedback = '🎉 Great Job! You have a solid understanding!';
    } else if (percentage >= 60) {
        feedback = '👍 Good effort! Keep practicing!';
    } else {
        feedback = '📚 Keep learning! Review the lessons and try again!';
    }

    results.innerHTML = `
        <h3>${feedback}</h3>
        <div class="result-score">${correctCount}/${quizQuestions.length}</div>
        <p>You got ${percentage.toFixed(1)}% correct!</p>
        <button class="quiz-btn" onclick="restartQuiz()" style="margin-top: 1rem; background-color: var(--primary-color);">Take Quiz Again</button>
    `;
    
    results.style.display = 'block';
    quizContainer.style.display = 'none';
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    quizStarted = true;
    document.getElementById('quizResults').style.display = 'none';
    document.querySelector('.quiz-container').style.display = 'block';
    displayQuestion();
}

// Start quiz when user clicks on it
const quizSection = document.getElementById('quiz');
if (quizSection) {
    quizSection.addEventListener('click', function(e) {
        if (!quizStarted && e.target !== this) {
            quizStarted = true;
            displayQuestion();
        }
    });
    
    // Also start quiz on first interaction
    document.addEventListener('click', function starter(e) {
        if (e.target.closest('#quiz') && !quizStarted) {
            quizStarted = true;
            displayQuestion();
            document.removeEventListener('click', starter);
        }
    });
}

// ==================== Contact Form ====================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// ==================== Monetization & Affiliate Functions ====================
function selectPlan(plan) {
    const plans = {
        'free': 'Free Plan - Basic Access',
        'pro': 'Pro Plan - $9.99/month',
        'vr-master': 'VR Master Plan - $19.99/month'
    };
    
    alert(`You selected: ${plans[plan]}\n\nIntegrate with payment gateway (Stripe, PayPal) to process payments.`);
}

function applyAsTutor() {
    const tutorEmail = prompt('Enter your email to apply as a tutor:');
    if (tutorEmail) {
        alert(`Thank you! Your tutoring application has been submitted.\n\nEmail: ${tutorEmail}\n\nWe'll review your application and contact you within 48 hours.`);
    }
}

function joinAffiliate() {
    const affiliateEmail = prompt('Enter your email to join the affiliate program:');
    if (affiliateEmail) {
        alert(`Welcome to Algebra Master Affiliate Program!\n\nEmail: ${affiliateEmail}\n\nYou'll earn 30% commission on every subscription referred.\n\nYour unique affiliate link will be sent shortly.`);
    }
}

function becomeCreator() {
    const creatorPlatform = prompt('Which platform do you create on? (YouTube/TikTok/Instagram):');
    if (creatorPlatform) {
        alert(`Great! We'd love to partner with you on ${creatorPlatform}!\n\nNext steps:\n1. Share your channel/profile\n2. We'll review your content\n3. Discuss revenue share terms\n\nEmail us at: creators@algebramaster.com`);
    }
}

// ==================== VR Section Functions ====================
function switchVRTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.vr-tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Remove active class from buttons
    const buttons = document.querySelectorAll('.vr-tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Mark button as active
    event.target.classList.add('active');
}

function demo3DEquation() {
    const canvas = document.getElementById('equationCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw axes
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 0);
    ctx.lineTo(150, 300);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.lineTo(300, 150);
    ctx.stroke();
    
    // Draw a parabola y = x²
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -150; x <= 150; x += 5) {
        const y = (x * x) / 150;
        const canvasX = 150 + x;
        const canvasY = 150 - y;
        if (x === -150) ctx.moveTo(canvasX, canvasY);
        else ctx.lineTo(canvasX, canvasY);
    }
    ctx.stroke();
    
    alert('🎨 3D Equation Visualization Demo\n\nThis shows a parabola (y = x²) in 2D.\n\nWith VR Master, you can:\n✓ Rotate in 3D space\n✓ Zoom in/out\n✓ Manipulate coefficients in real-time\n✓ See multiple equations simultaneously');
}

function demoGraphLab() {
    alert('📊 Data Visualization Lab Demo\n\nWith VR Master, explore:\n\n✓ Interactive 3D graphs\n✓ Real-time coefficient changes\n✓ Multiple function comparison\n✓ Data point manipulation\n✓ Immersive analysis environment');
}

function startVRGame() {
    alert('🎮 VR Challenge Game\n\nAvailable in VR Master tier:\n\n✓ Solve equations in 3D environments\n✓ Earn points and badges\n✓ Compete with other learners\n✓ Unlock achievements\n✓ Track progress on leaderboard');
}

function viewAchievements() {
    alert('🏆 Achievement System\n\nEarn badges in VR Master:\n\n🥇 Equation Master - Solve 50 equations correctly\n🥈 Graph Explorer - Complete 5 graph challenges\n🥉 Solver Expert - Use all solver types\n🌟 VR Pioneer - Complete VR tutorial\n👑 Algebra Champion - Score 100+ in VR games');
}

function joinVRClassroom() {
    alert('🌍 Collaborative VR Classrooms\n\nJoin global study sessions:\n\n✓ Real-time problem solving with peers\n✓ Interactive 3D shared workspace\n✓ Live instructor demonstrations\n✓ Global community of learners\n✓ 24/7 classroom availability\n\nFeature available in VR Master tier');
}

function joinGroup(groupName) {
    alert(`✓ Successfully joined: ${groupName.toUpperCase()}\n\nStudy group features:\n✓ 5 members maximum\n✓ Shared problem sets\n✓ Group chat & notes\n✓ Schedule study sessions\n✓ Track collective progress`);
}

function upgradeToVRMaster() {
    document.getElementById('paymentContainer').style.display = 'flex';
    selectPlan('vr-master');
}

// ==================== Payment System Functions ====================
function selectPlan(plan) {
    const plans = {
        'free': { name: 'Free Plan', price: 0 },
        'pro': { name: 'Pro Plan', price: 9.99 },
        'vr-master': { name: 'VR Master Plan', price: 19.99 }
    };
    
    const selectedPlan = plans[plan];
    
    if (plan === 'free') {
        alert(`✓ You're now on the ${selectedPlan.name}!\n\nFeatures:\n✓ 9 Basic Lessons\n✓ Basic Solver\n✓ 50 Algebra Topics\n✓ Quiz Practice`);
        return;
    }
    
    // Show payment modal for paid plans
    showPaymentModal(selectedPlan.name, selectedPlan.price);
}

function showPaymentModal(planName, price) {
    const container = document.getElementById('paymentContainer');
    if (!container) return;
    
    document.getElementById('paymentTitle').textContent = `Complete Your Payment - ${planName}`;
    document.getElementById('planName').textContent = `Plan: ${planName}`;
    document.getElementById('priceDetail').textContent = `Monthly Fee: $${price.toFixed(2)}`;
    document.getElementById('totalPrice').textContent = `Total: $${price.toFixed(2)}`;
    document.getElementById('chatInput').value = '';
    document.getElementById('sessionTime').textContent = '00:00';
    document.getElementById('sessionCost').textContent = '0.00';
    
    // Reset form
    document.getElementById('cardName').value = '';
    document.getElementById('cardEmail').value = '';
    document.getElementById('cardNumber').value = '';
    document.getElementById('cardExpiry').value = '';
    document.getElementById('cardCVV').value = '';
    
    // Set payment method
    const cardPayment = document.getElementById('cardPayment');
    const paypalPayment = document.getElementById('paypalPayment');
    if (cardPayment && paypalPayment) {
        cardPayment.classList.add('active');
        paypalPayment.classList.remove('active');
    }
    
    // Set up payment method switching
    const methods = document.querySelectorAll('input[name="method"]');
    methods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                if (cardPayment) cardPayment.classList.add('active');
                if (paypalPayment) paypalPayment.classList.remove('active');
            } else {
                if (cardPayment) cardPayment.classList.remove('active');
                if (paypalPayment) paypalPayment.classList.add('active');
            }
        });
    });
    
    container.style.display = 'flex';
}

function closePayment() {
    const container = document.getElementById('paymentContainer');
    if (container) container.style.display = 'none';
}

function processPayment() {
    const method = document.querySelector('input[name="method"]:checked').value;
    
    if (method === 'card') {
        const name = document.getElementById('cardName').value;
        const email = document.getElementById('cardEmail').value;
        const cardNumber = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('cardExpiry').value;
        const cvv = document.getElementById('cardCVV').value;
        
        if (!name || !email || !cardNumber || !expiry || !cvv) {
            alert('❌ Please fill in all card details');
            return;
        }
        
        if (cardNumber.length < 13) {
            alert('❌ Invalid card number');
            return;
        }
        
        // Simulated payment processing
        alert(`✓ Payment Processing...\n\nCard ending in: ${cardNumber.slice(-4)}\nEmail: ${email}\n\nIn production, this would connect to Stripe API.\n\n✓ Payment Successful! Your subscription is now active.`);
    } else {
        alert(`✓ Redirecting to PayPal...\n\nIn production, this would redirect to:\nhttps://www.paypal.com/cgi-bin/webscr\n\n✓ Complete payment on PayPal to activate subscription`);
    }
    
    closePayment();
}

// ==================== Chat & Tutor System ====================
let currentTutor = null;
let chatSessionStartTime = null;
let chatSessionCost = 0;

function startChat(tutorName, hourlyRate) {
    currentTutor = { name: tutorName, rate: hourlyRate };
    
    document.getElementById('chatTutorName').textContent = tutorName;
    document.getElementById('chatTutorStatus').textContent = '● Online';
    
    const chatWindow = document.getElementById('chatWindow');
    if (chatWindow) {
        chatWindow.style.display = 'flex';
    }
    
    // Clear messages
    const messagesContainer = document.getElementById('chatMessages');
    if (messagesContainer) {
        messagesContainer.innerHTML = `
            <div class="message tutor-message">
                <div class="message-content">
                    <p>Hi! 👋 I'm ${tutorName}, your algebra tutor. What topic would you like help with today?</p>
                    <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
                </div>
            </div>
        `;
    }
    
    // Start session timer
    chatSessionStartTime = Date.now();
    updateSessionTimer();
}

function scheduleChat(tutorName, hourlyRate) {
    const date = prompt(`Schedule a session with ${tutorName}\n\nEnter preferred time (e.g., "Tomorrow 3PM"):`);
    if (date) {
        alert(`✓ Session scheduled with ${tutorName}\n\nTime: ${date}\nRate: $${hourlyRate}/hour\n\nYou'll receive a confirmation email shortly.`);
    }
}

function closeChat() {
    const chatWindow = document.getElementById('chatWindow');
    if (chatWindow) {
        chatWindow.style.display = 'none';
    }
    
    if (chatSessionStartTime) {
        const sessionMinutes = Math.ceil((Date.now() - chatSessionStartTime) / 60000);
        const totalCost = (sessionMinutes / 60) * (currentTutor?.rate || 0);
        alert(`✓ Chat session ended\n\nDuration: ${sessionMinutes} minutes\nCost: $${totalCost.toFixed(2)}\n\nThank you for learning with us!`);
    }
}

function updateSessionTimer() {
    if (!chatSessionStartTime) return;
    
    const elapsed = Date.now() - chatSessionStartTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    
    const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    const costPerMinute = (currentTutor?.rate || 0) / 60;
    const totalCost = (elapsed / 60000) * (currentTutor?.rate || 0);
    
    document.getElementById('sessionTime').textContent = timeStr;
    document.getElementById('sessionCost').textContent = totalCost.toFixed(2);
    
    if (document.getElementById('chatWindow').style.display === 'flex') {
        setTimeout(updateSessionTimer, 1000);
    }
}

function handleChatMessage(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    userMessage.innerHTML = `
        <div class="message-content">
            <p>${escapeHtml(message)}</p>
            <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
        </div>
    `;
    messagesContainer.appendChild(userMessage);
    input.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Show typing indicator
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) typingIndicator.style.display = 'flex';
    
    // Simulate tutor response
    setTimeout(() => {
        const tutorMessage = document.createElement('div');
        tutorMessage.className = 'message tutor-message';
        
        const response = generateTutorResponse(message, currentTutor?.name);
        
        tutorMessage.innerHTML = `
            <div class="message-content">
                <p>${response}</p>
                <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
            </div>
        `;
        
        if (typingIndicator) typingIndicator.style.display = 'none';
        messagesContainer.appendChild(tutorMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1500);
}

function generateTutorResponse(userMessage, tutorName) {
    const responses = {
        'quadratic': 'Great question! For quadratic equations ax² + bx + c = 0, we use the quadratic formula. Let me show you step by step... Would you like me to explain the discriminant?',
        'linear': 'For linear equations, remember the goal is to isolate the variable. Can you tell me what equation you\'re working on?',
        'help': 'Of course! I\'m here to help. What specific topic are you struggling with?',
        'solve': 'I\'d love to help you solve that! Can you share the equation?',
        'graph': 'Graphing is visual and fun! Let me walk you through plotting points and understanding slope...',
        'problem': 'Let\'s break down this problem step by step. First, can you identify what we\'re solving for?',
        'default': '✓ Great point! Let me explain this further... *shares interactive visualization* Does this make sense so far?'
    };
    
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return responses.default;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function showTutorProfile() {
    if (!currentTutor) return;
    
    alert(`📋 Tutor Profile: ${currentTutor.name}\n\n⭐ Rating: 4.9/5\n✓ Specialization: Algebra Expert\n✓ Experience: 10+ years\n✓ Students Taught: 2000+\n✓ Rate: $${currentTutor.rate}/hour\n✓ Response Time: < 2 min\n\nCertifications: Mathematics PhD, Certified Math Educator`);
}

// Initialize theory content on page load
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('theory-content')) {
        displayTheoryContent('fundamentals');
    }
});
