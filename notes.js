window.WEEK_NOTES = [
{
id: "w1",
label: "Week 1",
title: "What optimisation is",
source: "Lectures 1 and 2. Why the module exists, and the three pieces of every model.",
html: `
<div class="callout"><b>Focus:</b> an optimisation model is an objective, decision variables, and constraints. The rest of the module is what changes when those pieces are linear, integer, or convex.</div>

<h3>The problem</h3>
<p>You choose values for the decisions so that a cost is as small as possible, or a utility is as large as possible, and every restriction is satisfied.</p>
$$\\begin{aligned}
\\min \\quad & f(x) \\\\
\\text{subject to} \\quad & h(x) = 0 \\\\
& g(x) \\le 0
\\end{aligned}$$
<div class="formula-box">
<ul>
<li>$f$ is the objective. Maximising $f$ is the same problem as minimising $-f$.</li>
<li>$x$ is the vector of decision variables. These are the things you choose.</li>
<li>$h(x)=0$ are equality constraints. $g(x)\\le 0$ are inequality constraints.</li>
<li>A point that satisfies every constraint is feasible. The best feasible point is optimal.</li>
</ul>
<p><b>Example Q.</b> A phone is chosen by price and battery life. Which of those is the objective and which is a constraint if you say "cheapest phone that lasts at least 10 hours"?</p>
<p><b>A.</b> Minimise price. Battery life $\\ge 10$ is a constraint. Swap them and you have a different problem: maximise battery life subject to a budget.</p>
</div>

<h3>What can vary</h3>
<table>
<tr><th>Choice</th><th>Examples in this module</th></tr>
<tr><td>Variables</td><td>continuous (hours, kilograms) or discrete (binary select, integer counts)</td></tr>
<tr><td>Objective and constraints</td><td>linear, convex, or neither</td></tr>
<tr><td>What you can promise</td><td>an optimum (LP, convex), a bound (relaxation, dual), or a near-optimum (approximation)</td></tr>
</table>
<div class="formula-box">
<p><b>Example Q.</b> "Use at most 40 hours" and "open this depot or not". Which variable is continuous and which is discrete?</p>
<p><b>A.</b> Hours can be continuous. Opening a depot is binary. Mixing them is an integer linear programme if the rest of the model is linear.</p>
</div>

<h3>Topics, in the order the lectures use them</h3>
<ul>
<li><b>Linear programming.</b> Linear objective, linear constraints, continuous variables.</li>
<li><b>Integer linear programming.</b> The same, with some variables forced to integers or to $\\{0,1\\}$.</li>
<li><b>Convex optimisation.</b> Convex objective, convex feasible set. A local minimum is global. This is where gradient descent, momentum, ADAM and Newton sit, and it is why machine learning training is an optimisation problem.</li>
<li><b>Metaheuristics.</b> Simulated annealing, genetic algorithms. No optimality guarantee. You design a representation, a cost, and a move.</li>
<li><b>Approximation algorithms.</b> Polynomial time, and a proof that the cost is within a factor of the optimum.</li>
<li><b>Constraint programming</b> is on the syllabus if time allows. The exam contrast is: ILP searches with a linear relaxation and bounds, CP searches by propagating richer constraints such as "all different".</li>
</ul>

<h3>Modelling is iterative</h3>
<p>A model that drops a real restriction produces an "optimum" that nobody can use. A model that copies every detail can be too hard to solve. Constraints are often discovered after you show someone a solution. That is a normal part of modelling, not a failure of the solver.</p>
<div class="formula-box">
<p><b>Example Q.</b> A roster puts the same student on two stands at 12:00. What was wrong with the model, the solver, or the data?</p>
<p><b>A.</b> The model. The missing constraint is "at most one stand at a time". The solver did what it was asked.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Supervised learning minimises training error. In the language of this week, what are $x$ and $f$?</p>
<p><b>A.</b> $x$ is the model parameters (weights). $f$ is the loss on the training set. Constraints are often absent, or they are a penalty such as "do not move too far from the current model".</p>
</div>

<h3>Exam cues</h3>
<ul>
<li>If a question says "formulate", the marks are for the variables, the objective and the constraints, not for a numerical answer.</li>
<li>Say what each variable means in the story of the question. "Let $x_1$ be the number of hours of exam preparation" earns the definition marks. Writing $x_1$ with no meaning does not.</li>
</ul>`
},
{
id: "w2",
label: "Week 2",
title: "Modelling linear programmes",
source: "Lecture 3. Diet problem, product mix, and the habit of writing variables before inequalities.",
html: `
<div class="callout"><b>Focus:</b> turn a paragraph into $\\max c^\\top x$ subject to $Ax \\le b$, $x\\ge 0$. Every number in the story has to land in the objective or in exactly one constraint.</div>

<h3>The three questions</h3>
<ol>
<li>What do you choose? Those are the decision variables, with units.</li>
<li>What are you pushing up or down? That is the objective, as a weighted sum of the variables.</li>
<li>What must not be broken? Each rule is one linear constraint.</li>
</ol>
<div class="formula-box">
<p><b>Example Q.</b> Regular staplers take 2 hours of assembly and 1 hour of finishing. Heavy-duty staplers take 3 hours of assembly and 2 hours of finishing. There are 100 assembly hours and 80 finishing hours. Profit is 5 per regular and 8 per heavy-duty. Write the LP.</p>
<p><b>A.</b> Let $R$ be the number of regular staplers and $H$ the number of heavy-duty staplers.</p>
$$\\begin{aligned}
\\text{maximise } & 5R+8H \\\\
\\text{subject to } & 2R+3H \\le 100 && \\text{(assembly)} \\\\
& R+2H \\le 80 && \\text{(finishing)} \\\\
& R,H \\ge 0
\\end{aligned}$$
<p>If the question does not say the counts must be whole numbers, leave them continuous. Adding integers without being asked turns it into an ILP and changes the method.</p>
</div>

<h3>Diet problem</h3>
<p>Foods $j=1,\\ldots,n$ cost $c_j$ per unit and contain $a_{ij}$ of nutrient $i$. You need at least $b_i$ of nutrient $i$. Let $x_j$ be the amount of food $j$.</p>
$$\\begin{aligned}
\\min \\quad & \\sum_j c_j x_j \\\\
\\text{subject to} \\quad & \\sum_j a_{ij} x_j \\ge b_i && (i=1,\\ldots,m) \\\\
& x_j \\ge 0
\\end{aligned}$$
<div class="formula-box">
<p><b>Example Q.</b> Food 1 costs 20 per kilo and food 2 costs 8. Nutrient minimums are 24, 12 and 1. Food 1 contains 3, 2, 0 of the three nutrients per kilo and food 2 contains 1, 2, 1. Write the LP. Do not solve it.</p>
<p><b>A.</b> The third nutrient only appears in food 2, so that row collapses to $x_2 \\ge 1$.</p>
$$\\begin{aligned}
\\text{minimise } & 20x_1+8x_2 \\\\
\\text{subject to } & 3x_1+x_2 \\ge 24 \\\\
& 2x_1+2x_2 \\ge 12 \\\\
& x_2 \\ge 1 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
</div>
<div class="formula-box">
<p><b>Example Q.</b> Same diet, but you want as much vitamin A as possible and you have upper limits on fat and carbohydrate instead of a cost. What changes?</p>
<p><b>A.</b> The objective becomes the vitamin row, and it is a maximisation. Fat and carbohydrate become $\\le$ constraints. The variables are still "how much of each food". This is the shape of the Spring 2024/25 diet question.</p>
</div>

<h3>Reading a story without double counting</h3>
<div class="formula-box">
<p><b>Example Q.</b> A student has 12 hours. Slides take 1 hour and give 2 points. A past paper takes 2 hours and gives 5 points. Only 4 past papers exist. Maximise the point gain.</p>
<p><b>A.</b> Let $x_1$ be the number of slide decks and $x_2$ the number of papers.</p>
$$\\begin{aligned}
\\text{maximise } & 2x_1+5x_2 \\\\
\\text{subject to } & x_1+2x_2 \\le 12 \\\\
& x_2 \\le 4 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p>The "4 papers" limit is its own constraint. It is not part of the time row.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Exam prep gives 4 points per hour and uses 3 caffeine units. Project writing gives 3 points per hour and uses 1 caffeine unit. At most 40 hours and 90 caffeine units. At least 8 hours must go to the project. Write the LP only.</p>
<p><b>A.</b> Let $x_1$ be exam-prep hours and $x_2$ project hours.</p>
$$\\begin{aligned}
\\text{maximise } & 4x_1+3x_2 \\\\
\\text{subject to } & x_1+x_2 \\le 40 \\\\
& 3x_1+x_2 \\le 90 \\\\
& x_2 \\ge 8 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p>The minimum on $x_2$ means $(0,0)$ is not feasible. That is why this LP needs phase 1 of simplex, which is week 6.</p>
</div>

<h3>Checks before you stop</h3>
<ul>
<li>Units match inside each row. Do not add hours to kilograms.</li>
<li>$\\le$ is a limit on a resource you consume. $\\ge$ is a requirement you must meet. Getting this backwards is the usual modelling error.</li>
<li>Non-negativity is a constraint. Write it.</li>
<li>If the question says "explain what the variables mean", that sentence is marked on its own.</li>
</ul>`
},
{
id: "w3",
label: "Week 3",
title: "Neighbourhoods, local and global",
source: "Lecture 4. Papadimitriou and Steiglitz style. This is the language simplex, annealing and genetic algorithms all share.",
html: `
<div class="callout"><b>Focus:</b> a neighbourhood says which solutions you are allowed to step to. A local optimum is the best point in its neighbourhood. A global optimum is the best feasible point anywhere.</div>

<h3>Formal view</h3>
<p>An instance is a pair $(F, c)$: a feasible set $F$ and a cost $c$. A neighbourhood is a function $N$ that assigns to each $x \\in F$ a set $N(x) \\subseteq F$ of nearby solutions.</p>
<ul>
<li>$x$ is a local minimum if $c(x) \\le c(y)$ for every $y \\in N(x)$.</li>
<li>$x$ is a global minimum if $c(x) \\le c(y)$ for every $y \\in F$.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> Local search starts at a feasible point and repeatedly moves to a neighbour with better cost, and stops when no neighbour is better. What has it found, and what has it not promised?</p>
<p><b>A.</b> A local optimum for that neighbourhood. It has not promised a global optimum, unless every local optimum is global. Convex problems have that property. A general integer problem does not.</p>
</div>

<h3>TSP as the running example</h3>
<p>A tour is a cycle through every city once. A typical neighbourhood is 2-opt: delete two edges and reconnect the two paths the other way. The search only looks at tours one 2-opt move away.</p>
<div class="formula-box">
<p><b>Example Q.</b> Is simplex a local search method? If it is, what is the neighbourhood?</p>
<p><b>A.</b> Yes. The feasible points it moves between are basic feasible solutions, the vertices of the polyhedron. The neighbourhood of a basis is the set of bases obtained by one pivot: one variable enters and one variable leaves. On a linear objective this local search does reach a global optimum, because of the geometry in weeks 4 and 5, not because local search always does.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Simulated annealing uses the same neighbourhood idea. What does it add that plain local search refuses to do?</p>
<p><b>A.</b> It sometimes steps to a worse neighbour. The probability of accepting a worse move falls as the temperature falls. That is how it tries to leave a local optimum. There is still no guarantee it finds the global one.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Nearest-neighbour for TSP: start at a city, repeatedly visit the closest unvisited city, then return. Is this local search, and does it approximate the optimum within a fixed factor on every instance?</p>
<p><b>A.</b> It is a construction heuristic, not a local search. It builds one tour and stops. It has no constant-factor guarantee on general TSP. A guarantee of that kind is an approximation algorithm, which is week 12.</p>
</div>

<h3>Exam cues</h3>
<ul>
<li>"Design a simulated annealing heuristic" means: representation, energy (cost), neighbourhood. One concrete move is enough.</li>
<li>Say whether the move can break a hard constraint. If it can, the energy needs a large penalty, not a silent rejection, unless you deliberately only generate feasible neighbours.</li>
</ul>`
},
{
id: "w4",
label: "Week 4",
title: "Geometry of linear programmes",
source: "Lecture 5. Polyhedra, vertices, and why the search can ignore the interior.",
html: `
<div class="callout"><b>Focus:</b> the feasible region of an LP is a convex polyhedron. If an optimum exists, at least one optimum is a vertex.</div>

<h3>Half-spaces and polyhedra</h3>
<p>One linear inequality is a half-space. A half-space is convex: the segment between two feasible points stays feasible. An intersection of convex sets is convex, so the feasible region $\{x \\mid Ax \\le b,\\; x \\ge 0\\}$ is a convex polyhedron.</p>
<div class="formula-box">
<p><b>Example Q.</b> Which of these are always true of an LP feasible region? (i) It is convex. (ii) It is bounded. (iii) The optimum, if it exists, is the centroid. (iv) If an optimum exists, a vertex is optimal.</p>
<p><b>A.</b> (i) and (iv). It need not be bounded, so a feasible LP need not have an optimum. The centroid of a triangle is not in general optimal. The level line of a linear objective last touches the region at a vertex, or along a whole face, and a face always has a vertex.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Is the union of two convex sets convex? Is a slab $\\{x \\mid \\alpha \\le a^\\top x \\le \\beta\\}$ convex? Is the union of two rectangles convex?</p>
<p><b>A.</b> The union need not be: two disjoint disks, and the midpoint of a segment between them, are a counterexample. A slab is the intersection of two half-spaces, so it is convex. A rectangle is a slab in each coordinate, so it is convex. The union of two rectangles need not be.</p>
</div>

<h3>Vertices and basic solutions</h3>
<p>In $n$ variables a vertex is a feasible point at which $n$ inequality constraints are tight, and those $n$ constraint normals are linearly independent. The slack (or surplus) form makes the same idea algebraic: choose $n$ basic variables, set the others to zero, and solve. If that solution is non-negative, it is a basic feasible solution, and it is a vertex.</p>
<div class="formula-box">
<p><b>Example Q.</b> In 2 variables, why do you only need to check corner points of the shaded region?</p>
<p><b>A.</b> A linear function on a convex polygon attains its maximum at a vertex. An edge can be entirely optimal if the objective is parallel to that edge, but then both endpoints are optimal too, so checking vertices still finds the optimal value.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Give a feasible LP with no optimal solution.</p>
<p><b>A.</b> Maximise $x_1$ subject to $x_1 \\ge 0$. The region is the non-negative ray. It is convex and unbounded, and the objective has no finite maximum.</p>
</div>

<h3>Convex functions, one definition you will reuse</h3>
<p>A set $C$ is convex if for all $x,y \\in C$ and all $\\lambda \\in [0,1]$, the point $\\lambda x + (1-\\lambda)y$ is in $C$. A function $f$ is convex if its epigraph is convex, or equivalently if $f(\\lambda x+(1-\\lambda)y) \\le \\lambda f(x)+(1-\\lambda)f(y)$.</p>
<p>An optimisation problem is convex when you minimise a convex function over a convex set. Then any local minimum is a global minimum.</p>
<div class="formula-box">
<p><b>Example Q.</b> Give one convex problem and one that is not.</p>
<p><b>A.</b> Convex: minimise $x^2$ over $\\mathbb{R}$, or any LP. Not convex: minimise $-x^2$ over $[-1,1]$ (the maximum of a convex function, equivalently a concave objective), or any ILP whose feasible set is a discrete cloud of points. A set of isolated points is not convex, because the segment between two feasible integers usually leaves the set.</p>
</div>`
},
{
id: "w5",
label: "Week 5",
title: "The graphical method",
source: "Lecture 6. Two variables only. This is the picture simplex is walking around.",
html: `
<div class="callout"><b>Focus:</b> draw each constraint, keep the correct side, evaluate the objective at the vertices. Know the three endings: one optimum, a whole edge of optima, or unbounded.</div>

<h3>Steps</h3>
<ol>
<li>Treat each inequality as a line. The line itself is the boundary.</li>
<li>Pick a test point (the origin, if it is not on the line) to see which side is feasible.</li>
<li>The feasible region is the intersection of those half-planes, including $x_1 \\ge 0$, $x_2 \\ge 0$ unless the problem says otherwise.</li>
<li>Find the corners by solving each pair of tight constraints.</li>
<li>Evaluate the objective at each corner. For a maximisation, take the largest value.</li>
</ol>
<div class="formula-box">
<p><b>Example Q.</b> Solve graphically.</p>
$$\\begin{aligned}
\\text{maximise } & x_1+x_2 \\\\
\\text{subject to } & x_1+2x_2 \\le 4 \\\\
& 2x_1+x_2 \\le 5 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> Vertices: $(0,0)$ value 0, $(0,2)$ value 2, $(2.5,0)$ value 2.5, and the intersection $x_1+2x_2=4$, $2x_1+x_2=5$, which is $x_1=2$, $x_2=1$, value 3. Optimum is $(2,1)$ with value 3.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> What is different about this one?</p>
$$\\begin{aligned}
\\text{maximise } & x_1+2x_2 \\\\
\\text{subject to } & x_1+2x_2 \\le 4 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> The objective is parallel to the constraint. Every point on the segment from $(0,2)$ to $(4,0)$ has value 4. There are infinitely many optima, and both endpoints are basic optima. Simplex will return one of the endpoints, depending on the pivot rule.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> What does the picture show, and what will simplex say?</p>
$$\\begin{aligned}
\\text{maximise } & x_1+x_2 \\\\
\\text{subject to } & x_1-x_2 \\le 1 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> The region is unbounded in the direction $(1,1)$, and the objective increases that way. There is no optimal solution. In simplex the entering column will have no positive entry, which is the algebraic version of "the edge never hits another constraint".</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Infeasible, unbounded, or optimal? Do it without a full solve.</p>
$$\\begin{aligned}
\\text{maximise } & 3x_1+4x_2 \\\\
\\text{subject to } & x_1+2x_2 \\le 4 \\\\
& 2x_1+x_2 \\le 6 \\\\
& x_1+x_2 \\ge 5 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> Infeasible. $x_1+x_2 \\ge 5$ and $x_2 \\ge 0$ give $x_1+2x_2 = (x_1+x_2)+x_2 \\ge 5$, which contradicts $x_1+2x_2 \\le 4$.</p>
</div>

<h3>Exam cues</h3>
<ul>
<li>On paper, a two-variable LP can be finished graphically even if the question later asks for simplex. Use the picture to check the tableau.</li>
<li>State the optimal point and the optimal value, and say which constraints are tight. Tight constraints are the ones with zero slack.</li>
</ul>`
},
{
id: "w6",
label: "Week 6",
title: "The simplex method",
source: "Lecture 8. Tableaus, phase 1, degeneracy, and what the exam means by 'show the workings'.",
html: `
<div class="callout"><b>Focus:</b> one basis per tableau. For a maximisation, the pivot column is the most negative coefficient in the objective row. The pivot row is the smallest non-negative ratio of right-hand side to pivot-column entry. Stop when the objective row has no negative coefficient.</div>

<h3>Setup for $\\le$ constraints</h3>
<p>Maximise $c^\\top x$ subject to $Ax \\le b$, $x \\ge 0$, with $b \\ge 0$. Add a slack $s_i \\ge 0$ to each row so that $Ax+s=b$. The slacks are a ready-made feasible basis. The objective row is written so that the constants on the left are the negatives of the original costs: you are looking at reduced costs.</p>
<div class="formula-box">
<p><b>Example Q.</b> Run simplex on the diet question with vitamin A as the objective and upper limits on carbohydrate and fat.</p>
$$\\begin{aligned}
\\text{maximise } & 3x_1+2x_2 \\\\
\\text{subject to } & 4x_1+2x_2 \\le 5 \\\\
& x_1+x_2 \\le 2 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> Add a slack to each $\\le$ row.</p>
$$\\begin{aligned}
4x_1+2x_2+s_1 &= 5 \\\\
x_1+x_2+s_2 &= 2 \\\\
z-3x_1-2x_2 &= 0
\\end{aligned}$$
<table class="simplex">
<caption>Start. Most negative in the $z$ row is $-3$, so $x_1$ enters. Smallest positive ratio is $5/4$, so $s_1$ leaves.</caption>
<tr><th class="basis">Basis</th><th class="enter">$x_1$</th><th>$x_2$</th><th>$s_1$</th><th>$s_2$</th><th>RHS</th><th>Ratio</th></tr>
<tr class="leave"><td class="basis">$s_1$</td><td class="pivot">4</td><td>2</td><td>1</td><td>0</td><td>5</td><td>5/4</td></tr>
<tr><td class="basis">$s_2$</td><td class="enter">1</td><td>1</td><td>0</td><td>1</td><td>2</td><td>2</td></tr>
<tr class="obj"><td class="basis">$z$</td><td class="enter">$-3$</td><td>$-2$</td><td>0</td><td>0</td><td>0</td><td></td></tr>
</table>
<p class="simplex-note">Gold cell: the pivot. Shaded column: entering variable. Shaded row: leaving variable.</p>
<table class="simplex">
<caption>After the pivot. $x_2$ now has the only negative reduced cost. Ratios $5/2$ and $3/2$, so $s_2$ leaves.</caption>
<tr><th class="basis">Basis</th><th>$x_1$</th><th class="enter">$x_2$</th><th>$s_1$</th><th>$s_2$</th><th>RHS</th><th>Ratio</th></tr>
<tr><td class="basis">$x_1$</td><td>1</td><td class="enter">1/2</td><td>1/4</td><td>0</td><td>5/4</td><td>5/2</td></tr>
<tr class="leave"><td class="basis">$s_2$</td><td>0</td><td class="pivot">1/2</td><td>$-1/4$</td><td>1</td><td>3/4</td><td>3/2</td></tr>
<tr class="obj"><td class="basis">$z$</td><td>0</td><td class="enter">$-1/2$</td><td>3/4</td><td>0</td><td>15/4</td><td></td></tr>
</table>
<table class="simplex">
<caption>Final. Every coefficient in the $z$ row is $\\ge 0$, so stop.</caption>
<tr><th class="basis">Basis</th><th>$x_1$</th><th>$x_2$</th><th>$s_1$</th><th>$s_2$</th><th>RHS</th></tr>
<tr><td class="basis">$x_1$</td><td>1</td><td>0</td><td>1/2</td><td>$-1$</td><td>1/2</td></tr>
<tr><td class="basis">$x_2$</td><td>0</td><td>1</td><td>$-1/2$</td><td>2</td><td>3/2</td></tr>
<tr class="obj"><td class="basis">$z$</td><td>0</td><td>0</td><td>1/2</td><td>1</td><td>9/2</td></tr>
</table>
<p>Read the basic column against the right-hand side. Half a unit of food 1, $3/2$ units of food 2, vitamin A equal to $9/2$. Both slacks are nonbasic, so both resources are tight.</p>
</div>

<h3>Phase 1</h3>
<p>If the origin is not feasible, slacks are not a feasible basis. Typical causes: a $\\ge$ constraint, or an equality. Subtract a surplus from a $\\ge$ row, then add an artificial variable to every row that still has no obvious basic variable. Maximise the negative of the sum of artificials (or minimise the sum). If the best value is 0, drop the artificial columns and start phase 2 from that basis. If the best value is negative (the sum of artificials is positive), the LP is infeasible.</p>
<div class="formula-box">
<p><b>Example Q.</b> Find a feasible solution by phase 1 only.</p>
$$\\begin{aligned}
\\text{maximise } & 4x_1+3x_2 \\\\
\\text{subject to } & x_1+x_2 \\le 40 \\\\
& 3x_1+x_2 \\le 90 \\\\
& x_2 \\ge 8 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> The origin fails $x_2 \\ge 8$. One surplus and one artificial:</p>
$$\\begin{aligned}
x_1+x_2+s_1 &= 40 \\\\
3x_1+x_2+s_2 &= 90 \\\\
x_2-s_3+a &= 8
\\end{aligned}$$
<p>Phase 1 maximises $w=-a$. After $a$ is priced out of the objective, $x_2$ enters.</p>
<table class="simplex">
<caption>Phase 1 start. Ratios 40, 90 and 8. The artificial leaves.</caption>
<tr><th class="basis">Basis</th><th>$x_1$</th><th class="enter">$x_2$</th><th>$s_1$</th><th>$s_2$</th><th>$s_3$</th><th>$a$</th><th>RHS</th><th>Ratio</th></tr>
<tr><td class="basis">$s_1$</td><td>1</td><td class="enter">1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>40</td><td>40</td></tr>
<tr><td class="basis">$s_2$</td><td>3</td><td class="enter">1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>90</td><td>90</td></tr>
<tr class="leave"><td class="basis">$a$</td><td>0</td><td class="pivot">1</td><td>0</td><td>0</td><td>$-1$</td><td>1</td><td>8</td><td>8</td></tr>
<tr class="obj"><td class="basis">$w$</td><td>0</td><td class="enter">$-1$</td><td>0</td><td>0</td><td>1</td><td>0</td><td>$-8$</td><td></td></tr>
</table>
<table class="simplex">
<caption>Phase 1 done. $w=0$ and $a$ is nonbasic, so this basis is feasible for the original LP. Stop: the question did not ask for phase 2.</caption>
<tr><th class="basis">Basis</th><th>$x_1$</th><th>$x_2$</th><th>$s_1$</th><th>$s_2$</th><th>$s_3$</th><th>$a$</th><th>RHS</th></tr>
<tr><td class="basis">$s_1$</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>$-1$</td><td>32</td></tr>
<tr><td class="basis">$s_2$</td><td>3</td><td>0</td><td>0</td><td>1</td><td>1</td><td>$-1$</td><td>82</td></tr>
<tr><td class="basis">$x_2$</td><td>0</td><td>1</td><td>0</td><td>0</td><td>$-1$</td><td>1</td><td>8</td></tr>
<tr class="obj"><td class="basis">$w$</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
</table>
<p>Read off $x_1=0$, $x_2=8$: no exam-prep hours, and 8 hours of project writing. Phase 2 would maximise $4x_1+3x_2$ from this basis.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Why does this LP need phase 1, and what feasible point does phase 1 produce?</p>
$$\\begin{aligned}
\\text{maximise } & x_1+3x_2 \\\\
\\text{subject to } & 2x_1-2x_2 = 1 \\\\
& x_1+x_2 \\ge 5 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> $(0,0)$ fails both constraints. Artificials on both rows:</p>
$$\\begin{aligned}
2x_1-2x_2+a_1 &= 1 \\\\
x_1+x_2-s+a_2 &= 5
\\end{aligned}$$
<table class="simplex">
<caption>Phase 1 start, after pricing out $a_1$ and $a_2$. Enter $x_1$. Ratios $1/2$ and $5$, so $a_1$ leaves.</caption>
<tr><th class="basis">Basis</th><th class="enter">$x_1$</th><th>$x_2$</th><th>$s$</th><th>$a_1$</th><th>$a_2$</th><th>RHS</th><th>Ratio</th></tr>
<tr class="leave"><td class="basis">$a_1$</td><td class="pivot">2</td><td>$-2$</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1/2</td></tr>
<tr><td class="basis">$a_2$</td><td class="enter">1</td><td>1</td><td>$-1$</td><td>0</td><td>1</td><td>5</td><td>5</td></tr>
<tr class="obj"><td class="basis">$w$</td><td class="enter">$-3$</td><td>1</td><td>1</td><td>0</td><td>0</td><td>$-6$</td><td></td></tr>
</table>
<table class="simplex">
<caption>Enter $x_2$. The $x_1$ row has a negative entry in that column, so it has no ratio. $a_2$ leaves.</caption>
<tr><th class="basis">Basis</th><th>$x_1$</th><th class="enter">$x_2$</th><th>$s$</th><th>$a_1$</th><th>$a_2$</th><th>RHS</th><th>Ratio</th></tr>
<tr><td class="basis">$x_1$</td><td>1</td><td class="enter">$-1$</td><td>0</td><td>1/2</td><td>0</td><td>1/2</td><td></td></tr>
<tr class="leave"><td class="basis">$a_2$</td><td>0</td><td class="pivot">2</td><td>$-1$</td><td>$-1/2$</td><td>1</td><td>9/2</td><td>9/4</td></tr>
<tr class="obj"><td class="basis">$w$</td><td>0</td><td class="enter">$-2$</td><td>1</td><td>3/2</td><td>0</td><td>$-9/2$</td><td></td></tr>
</table>
<table class="simplex">
<caption>Phase 1 optimum. $w=0$, both artificials nonbasic.</caption>
<tr><th class="basis">Basis</th><th>$x_1$</th><th>$x_2$</th><th>$s$</th><th>$a_1$</th><th>$a_2$</th><th>RHS</th></tr>
<tr><td class="basis">$x_1$</td><td>1</td><td>0</td><td>$-1/2$</td><td>1/4</td><td>1/2</td><td>11/4</td></tr>
<tr><td class="basis">$x_2$</td><td>0</td><td>1</td><td>$-1/2$</td><td>$-1/4$</td><td>1/2</td><td>9/4</td></tr>
<tr class="obj"><td class="basis">$w$</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
</table>
<p>Feasible point: $x_1=11/4$, $x_2=9/4$. Check: $2(11/4)-2(9/4)=1$ and $11/4+9/4=5$.</p>
</div>

<h3>Degeneracy, cycling, complexity</h3>
<ul>
<li>A basis is degenerate when a basic variable is zero. The ratio test can give 0, the objective does not change, and you have moved to another basis of the same vertex.</li>
<li>With a careless pivot rule the tableau can cycle. Bland's rule (smallest index among eligible entering and leaving variables) or a lexicographic rule stops cycles. With such a rule, simplex terminates, because there are finitely many bases and a cycle is the only way to run forever.</li>
<li>Termination is not the same as polynomial time. The worst case is exponential. LP is still solvable in polynomial time by other methods. Simplex is not a polynomial algorithm.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> "Simplex always converges in polynomial time for any feasible LP." True or false, and which statement is the careful one?</p>
<p><b>A.</b> False. With an anti-cycling rule it reaches an optimum in finitely many pivots, but the worst-case number of pivots is exponential. That is the correct option on the 2026 multiple-choice part.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> The entering column is $(0,\\,-2,\\,1)$ in three rows and the objective coefficient is negative. Is the LP unbounded?</p>
<p><b>A.</b> Not yet. There is a positive entry (the third row), so a ratio exists and a pivot is possible. It is unbounded only when every entry in the entering column is $\\le 0$.</p>
</div>`
},
{
id: "w7",
label: "Week 7",
title: "Duality and sensitivity",
source: "Lecture 10. Pottery example, the sign table, weak and strong duality, shadow prices.",
html: `
<div class="callout"><b>Focus:</b> the dual is the tightest bound you can build by weighting the primal constraints. Writing the dual is a mechanical translation. Interpreting infeasibility and sensitivity is the part that needs a sentence.</div>

<h3>Where the dual comes from</h3>
<p>Pottery. Take $y_1 \\ge 0$ times the hours row and $y_2 \\ge 0$ times the clay row. If those weights dominate the profit coefficients, every feasible $(x_1,x_2)$ has profit at most $40y_1+120y_2$. The cheapest such upper bound is the dual.</p>
$$\\begin{aligned}
\\text{maximise } & 40x_1+50x_2 \\\\
\\text{subject to } & x_1+2x_2 \\le 40 && \\text{(hours)} \\\\
& 4x_1+3x_2 \\le 120 && \\text{(clay)} \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
$$\\begin{aligned}
\\text{minimise } & 40y_1+120y_2 \\\\
\\text{subject to } & y_1+4y_2 \\ge 40 \\\\
& 2y_1+3y_2 \\ge 50 \\\\
& y_1,y_2 \\ge 0
\\end{aligned}$$
<div class="formula-box">
<p><b>Example Q.</b> In that story, what is $y_1$ at the optimum, in words?</p>
<p><b>A.</b> The shadow price of an hour of labour: how much the optimal profit would move if you had one more hour, inside the range where the same basis stays optimal. The dual objective is in euro, so $y_1$ is in euro per hour.</p>
</div>

<h3>The translation table</h3>
<p>This is the rule used in the 2026 worked dual. Primal minimisation, dual maximisation:</p>
<table>
<tr><th>Primal</th><th>Dual</th></tr>
<tr><td>$\\ge$ constraint</td><td>variable $\\ge 0$</td></tr>
<tr><td>$=$ constraint</td><td>variable free</td></tr>
<tr><td>$\\le$ constraint</td><td>variable $\\le 0$</td></tr>
<tr><td>variable $\\ge 0$</td><td>constraint $\\le$</td></tr>
<tr><td>variable free</td><td>constraint $=$</td></tr>
<tr><td>variable $\\le 0$</td><td>constraint $\\ge$</td></tr>
</table>
<p>Primal maximisation swaps max and min and flips every inequality. Equality and "free" do not flip.</p>
<div class="formula-box">
<p><b>Example Q.</b> Write the dual. This is the 2026 one.</p>
$$\\begin{aligned}
\\text{minimise } & 5x_1+8x_2 \\\\
\\text{subject to } & 3x_1+2x_2 \\ge 15 \\\\
& x_1+4x_2 = 20 \\\\
& x_1-x_2 \\le 5 \\\\
& x_1 \\ge 0,\\; x_2 \\text{ free}
\\end{aligned}$$
<p><b>A.</b> $x_2$ free forces the second dual constraint to be an equality. The $\\le$ row in a minimisation forces $y_3 \\le 0$.</p>
$$\\begin{aligned}
\\text{maximise } & 15y_1+20y_2+5y_3 \\\\
\\text{subject to } & 3y_1+y_2+y_3 \\le 5 \\\\
& 2y_1+4y_2-y_3 = 8 \\\\
& y_1 \\ge 0,\\; y_2 \\text{ free},\\; y_3 \\le 0
\\end{aligned}$$
</div>
<div class="formula-box">
<p><b>Example Q.</b> Write the dual.</p>
$$\\begin{aligned}
\\text{maximise } & 6x_1+4x_2 \\\\
\\text{subject to } & 2x_1+4x_2 \\ge 12 \\\\
& x_1+x_2 = 7 \\\\
& x_1 \\le 4 \\\\
& x_2 \\le 5 \\\\
& x_1,x_2 \\ge 0
\\end{aligned}$$
<p><b>A.</b> $y_1 \\le 0$ because a $\\ge$ row in a maximisation is the non-standard direction. $y_2$ is free. $y_3 \\ge 0$ and $y_4 \\ge 0$.</p>
$$\\begin{aligned}
\\text{minimise } & 12y_1+7y_2+4y_3+5y_4 \\\\
\\text{subject to } & 2y_1+y_2+y_3 \\ge 6 \\\\
& 4y_1+y_2+y_4 \\ge 4 \\\\
& y_1 \\le 0,\\; y_2 \\text{ free},\\; y_3 \\ge 0,\\; y_4 \\ge 0
\\end{aligned}$$
</div>
<div class="formula-box">
<p><b>Example Q.</b> Write the dual.</p>
$$\\begin{aligned}
\\text{maximise } & x_1+2x_2+3x_3 \\\\
\\text{subject to } & 3x_1+5x_2+4x_3 = 7 \\\\
& 6x_1+x_2+2x_3 \\le 5 \\\\
& 4x_1-3x_2-x_3 \\ge 10 \\\\
& x_1,x_2,x_3 \\ge 0
\\end{aligned}$$
<p><b>A.</b> $y_1$ is free, $y_2 \\ge 0$, and $y_3 \\le 0$.</p>
$$\\begin{aligned}
\\text{minimise } & 7y_1+5y_2+10y_3 \\\\
\\text{subject to } & 3y_1+6y_2+4y_3 \\ge 1 \\\\
& 5y_1+y_2-3y_3 \\ge 2 \\\\
& 4y_1+2y_2-y_3 \\ge 3 \\\\
& y_1 \\text{ free},\\; y_2 \\ge 0,\\; y_3 \\le 0
\\end{aligned}$$
</div>

<h3>What the two problems say about each other</h3>
<ul>
<li><b>Weak duality.</b> For a maximisation primal, any feasible primal value is $\\le$ any feasible dual value. A feasible dual solution is a proof of an upper bound, even if you never solve the primal.</li>
<li><b>Strong duality.</b> If both are feasible, both have optima and the optimal values are equal.</li>
<li>If the dual is infeasible, the primal is infeasible or unbounded. It cannot be optimal, or the dual would be optimal too.</li>
<li>If the primal has a feasible solution, the dual cannot be unbounded in the "wrong" direction: an unbounded dual would push the bound through every primal feasible value.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> You know one feasible solution of a maximisation primal. Which can the dual be: optimal, infeasible, unbounded?</p>
<p><b>A.</b> Optimal, if the primal is also bounded. Infeasible, if the primal is unbounded. Not unbounded: an unbounded minimisation dual would have feasible values below the known primal value, which weak duality forbids.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Give any LP whose dual is infeasible.</p>
<p><b>A.</b> Maximise $x_1$ subject to $x_1 \\ge 0$. The primal is unbounded. The dual would need a constraint that says $0 \\ge 1$, because there is no primal row to build a positive coefficient for $x_1$. That dual constraint is impossible.</p>
</div>

<h3>Sensitivity</h3>
<p>The allowable range is the set of changes that keep the current basis optimal.</p>
<ul>
<li>Change the right-hand side inside its range: the basis stays. The basic values $x_B=B^{-1}b$ change. The objective changes.</li>
<li>Change an objective coefficient inside its range: the basis stays and the basic values stay. The objective value changes, because you are pricing the same point with new costs.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> A maximisation ILP has optimal value $w^*$. Its LP relaxation has optimal value $v^*$. A feasible solution of the dual of that relaxation has value $y^*$. How do they order?</p>
<p><b>A.</b> $w^* \\le v^* \\le y^*$. The integer optimum cannot beat the relaxation. Any feasible dual value is an upper bound on the relaxation. Equality throughout holds when the relaxation is integer and the dual solution is optimal, but the question only gives a feasible dual solution, so the second comparison is $\\le$.</p>
</div>`
},
{
id: "w8",
label: "Week 8",
title: "Formulating integer linear programmes",
source: "Lectures 11 and 13. Binary logic, assignment, matching, independent set. This is the formulation half of the exam.",
html: `
<div class="callout"><b>Focus:</b> linear inequalities that force logical rules on $\\{0,1\\}$ variables. The inequalities have to be right for every 0/1 assignment, not just the one you have in mind.</div>

<h3>Patterns worth being able to write cold</h3>
<table>
<tr><th>English</th><th>Constraint</th></tr>
<tr><td>at most one of $x,y$</td><td>$x+y \\le 1$</td></tr>
<tr><td>exactly one of $x,y$</td><td>$x+y = 1$</td></tr>
<tr><td>at least one</td><td>$x+y \\ge 1$</td></tr>
<tr><td>at least two of $x,y,z$</td><td>$x+y+z \\ge 2$</td></tr>
<tr><td>if $x$ then $y$</td><td>$x \\le y$</td></tr>
<tr><td>if $x$ then not $y$</td><td>$x+y \\le 1$</td></tr>
<tr><td>if $x$ is off then $y$ is off</td><td>$y \\le x$</td></tr>
<tr><td>$z$ only if $x$ and $y$</td><td>$z \\le x$, $z \\le y$</td></tr>
<tr><td>if $x$ then neither $y$ nor $z$</td><td>$x+y \\le 1$, $x+z \\le 1$</td></tr>
</table>
<div class="formula-box">
<p><b>Example Q.</b> Features use 50, 70, 60, 40, 80 hours and give value 80, 110, 95, 60, 130. You have 200 hours. Feature 3 only if feature 1 is chosen. At most one of features 4 and 5. Formulate.</p>
<p><b>A.</b> $x_i \\in \\{0,1\\}$, equal to 1 if feature $i$ is built. This is the 2026 formulation. Each constraint is its own mark block.</p>
$$\\begin{aligned}
\\text{maximise } & 80x_1+110x_2+95x_3+60x_4+130x_5 \\\\
\\text{subject to } & 50x_1+70x_2+60x_3+40x_4+80x_5 \\le 200 \\\\
& x_3 \\le x_1 \\\\
& x_4+x_5 \\le 1 \\\\
& x_i \\in \\{0,1\\}
\\end{aligned}$$
</div>
<div class="formula-box">
<p><b>Example Q.</b> Four patients, four rooms, value $v_{ij}$ for putting patient $i$ in room $j$. Every patient once, every room once, maximise total value.</p>
<p><b>A.</b> That is the assignment problem. Do not use $\\le$ here: "exactly one" is an equality. A $\\le$ would allow an empty room.</p>
$$\\begin{aligned}
\\text{maximise } & \\sum_{i,j} v_{ij} x_{ij} \\\\
\\text{subject to } & \\sum_j x_{ij} = 1 && \\text{for each patient } i \\\\
& \\sum_i x_{ij} = 1 && \\text{for each room } j \\\\
& x_{ij} \\in \\{0,1\\}
\\end{aligned}$$
</div>

<h3>Graphs</h3>
<div class="formula-box">
<p><b>Example Q.</b> Maximum matching. A matching is a set of edges with no two sharing a vertex. Write an ILP.</p>
<p><b>A.</b> $x_e$ is 1 if edge $e$ is taken. The objective counts edges. The constraints are the definition of a matching. Nothing else is required.</p>
$$\\begin{aligned}
\\text{maximise } & \\sum_e x_e \\\\
\\text{subject to } & \\sum_{e \\ni v} x_e \\le 1 && \\text{for each vertex } v \\\\
& x_e \\in \\{0,1\\}
\\end{aligned}$$
</div>
<div class="formula-box">
<p><b>Example Q.</b> Largest team, with an edge between any two people who refuse to work together. Write the ILP. The edges are the incompatible pairs, not the friendships.</p>
<p><b>A.</b> $x_i$ is 1 if person $i$ is on the team. This is a maximum independent set. On the Spring 2024/25 figure, person 2 is incompatible with 1, 3, 5, 7, 8 and 10, so those six inequalities are part of the model, together with one inequality for every other edge.</p>
$$\\begin{aligned}
\\text{maximise } & \\sum_i x_i \\\\
\\text{subject to } & x_i+x_j \\le 1 && \\text{for every edge } \\{i,j\\} \\\\
& x_i \\in \\{0,1\\}
\\end{aligned}$$
</div>
<div class="formula-box">
<p><b>Example Q.</b> You need a cover of the edges: every edge must touch a chosen vertex, and you want as few vertices as possible. How does the ILP differ from the team ILP?</p>
<p><b>A.</b> The inequality has flipped from "at most one" to "at least one", and the objective has flipped from max to min. Same variables, different problem. This is the vertex-cover ILP used for the rounding algorithm in week 12.</p>
$$\\begin{aligned}
\\text{minimise } & \\sum_v x_v \\\\
\\text{subject to } & x_u+x_v \\ge 1 && \\text{for every edge } \\{u,v\\} \\\\
& x_v \\in \\{0,1\\}
\\end{aligned}$$
</div>

<h3>Checks</h3>
<ul>
<li>Try the constraint on the four binary pairs. "If $x$ then $y$" must allow $(0,0)$, $(0,1)$ and $(1,1)$, and forbid $(1,0)$. If your inequality forbids $(0,1)$ you have written the converse by mistake.</li>
<li>Write the domain. $x_i \\in \\{0,1\\}$ is a constraint, and it is worth marks.</li>
<li>A sum of binaries is linear. A product $x_i x_j$ is not. Do not multiply variables. Encode "both" with the inequalities above.</li>
</ul>`
},
{
id: "w9",
label: "Week 9",
title: "Solving integer programmes",
source: "Lecture 12. LP relaxation, the four facts that keep appearing as tick-boxes, branch and bound.",
html: `
<div class="callout"><b>Focus:</b> solve the LP you get by forgetting the integers. That solution bounds the ILP, and it tells you when to branch. You are more likely to be asked the relationships than to run a full tree by hand.</div>

<h3>Relaxation facts</h3>
<p>For a minimisation problem, write $z_{ILP}$ for the integer optimum, $z_{LP}$ for the relaxation optimum, and $z_{D}$ for the dual of the relaxation.</p>
<ul>
<li>Every ILP-feasible point is LP-feasible. The converse is false.</li>
<li>If the LP is infeasible, the ILP is infeasible.</li>
<li>If the LP optimum is integer, it is optimal for the ILP.</li>
<li>$z_{D} = z_{LP} \\le z_{ILP}$ when the LP has an optimum. The relaxation is optimistic for a minimisation.</li>
<li>For a maximisation the relaxation is an upper bound: $z_{ILP} \\le z_{LP}$.</li>
<li>The ILP can be infeasible while the LP is feasible, and even while the LP is unbounded. Equalities with a fractional right-hand side are the usual example: $x_1-2x_2 = 1/2$, $x \\ge 0$ is unbounded over the reals and impossible over the integers.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> Which are true? (a) An integer LP optimum is an ILP optimum. (b) LP feasible implies ILP feasible. (c) ILP feasible implies LP feasible. (d) The ILP can be infeasible while the LP is unbounded.</p>
<p><b>A.</b> (a), (c), (d). (b) is the one that fails: $x=1/2$ can be the only LP solution of $x \\le 1/2$, $x \\ge 1/2$.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> You add one extra constraint to a maximisation ILP. What happens to the optimal value, and what happens to feasible solutions of the new problem?</p>
<p><b>A.</b> The new optimal value is less than or equal to the old one. Any point that is feasible after the extra constraint was already feasible before it. If the old optimum happens to satisfy the new constraint, it is still optimal.</p>
</div>

<h3>Branch and bound, the three words</h3>
<ol>
<li><b>Bound.</b> Solve the LP relaxation. For a minimisation, that value is a lower bound on this branch. If you already have an integer solution as good as this bound, the branch cannot win.</li>
<li><b>Branch.</b> If a variable that should be integer is fractional, say $x_j = 3.4$, split into $x_j \\le 3$ and $x_j \\ge 4$. Those are two new LPs.</li>
<li><b>Fathom</b> a node when its LP is infeasible, or its bound cannot beat the best integer solution found so far, or its LP solution is already integer (then you may update the incumbent).</li>
</ol>
<div class="formula-box">
<p><b>Example Q.</b> Minimisation. The best integer solution so far has cost 10. A node has LP cost 7.2 with $x_1=2.4$. Do you fathom it?</p>
<p><b>A.</b> No. 7.2 is better than 10, so this branch might still contain an integer point better than 10. Branch on $x_1 \\le 2$ and $x_1 \\ge 3$. If instead the LP cost had been 10.4, you would fathom: every integer point in that branch costs at least 10.4, which cannot beat 10.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Why does branch and bound finish with a proven optimum, while simulated annealing does not?</p>
<p><b>A.</b> Every integer solution lives in some leaf, and a fathomed node is a proof that nothing inside it is better than the incumbent. When every node is fathomed, the incumbent is optimal. Annealing only samples neighbours. Stopping it does not prove that a better point is absent.</p>
</div>`
},
{
id: "w10",
label: "Week 10",
title: "Convex problems and gradient descent",
source: "Lectures 14 and 15. Why convexity matters, and the failure modes of a fixed step size.",
html: `
<div class="callout"><b>Focus:</b> convex means a local minimum is global, so a downhill method is enough. Gradient descent is that method with one shared step size. Most exam sentences are about when that step size is a bad compromise.</div>

<h3>The definition you can use in a sentence</h3>
<p>Minimise a convex $f$ over a convex set. The segment between two feasible points stays feasible, and the function along that segment lies under the chord. A point where no feasible descent direction exists is a global minimum. Non-convex losses in machine learning do not have this promise. Gradient descent, ADAM and quasi-Newton are still used on them. You should say that plainly if a tick-box offers it.</p>
<div class="formula-box">
<p><b>Example Q.</b> Which statements are fair? (i) Started near a solution, Newton converges quickly. (ii) In descent methods the search direction hardly matters. (iii) Gradient descent and ADAM are used on machine learning losses that are not convex. (iv) The secant method approximates the second derivative in one variable.</p>
<p><b>A.</b> (i), (iii), (iv). (ii) is false. Steepest descent, a Newton direction and a coordinate direction are different algorithms. On a thin valley the steepest-descent direction is what causes the zigzag.</p>
</div>

<h3>Gradient descent</h3>
$$x^{(k+1)} = x^{(k)} - \\alpha \\nabla f(x^{(k)})$$
<ul>
<li>Too small $\\alpha$: you move the right way and run out of iterations.</li>
<li>Too large $\\alpha$: the loss oscillates or diverges.</li>
<li>Ill-conditioned $f$: the curvature is very different in different directions (a long thin valley, condition number in the hundreds or thousands). One $\\alpha$ cannot suit both directions. The steep direction forces $\\alpha$ down, and the flat direction barely moves.</li>
<li>The same $\\alpha$ is used for every coordinate. That is the contrast with ADAM.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> $f(x,y)=0.01 x^2 + 10 y^2$. The gradient is $(0.02x,\\, 20y)$. Why is a shared learning rate uncomfortable here?</p>
<p><b>A.</b> The $y$ curvature is 1000 times the $x$ curvature. A step that is stable in $y$ is tiny in $x$, so $x$ crawls toward 0. A step that would finish $x$ quickly overshoots in $y$ and the iterates bounce across the valley.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> The loss oscillates and does not fall. Someone suggests "the learning rate is too small, so it vibrates in place". What is wrong with that diagnosis?</p>
<p><b>A.</b> A rate that is too small makes a smooth, slow decrease, not a wild oscillation. Oscillation means the step is too long on at least one coordinate. ADAM can still converge on the same loss because momentum damps the bounce and the second-moment term shortens the step on the high-variance coordinate.</p>
</div>

<h3>ReLU, because it has been examined</h3>
<p>$\\sigma(z)=\\max(0,z)$, with derivative 1 for $z&gt;0$ and 0 for $z&lt;0$. If $z=w^\\top x+b$ is negative on every sample in the batch, then $\\partial L/\\partial w = 0$ and $\\partial L/\\partial b = 0$. Gradient descent adds nothing. ADAM's moment estimates see a zero gradient, so they do not move $w$ or $b$ either. The neuron stays dead.</p>
<div class="formula-box">
<p><b>Example Q.</b> Name one change to ReLU that stops the derivative being identically zero on the negative side.</p>
<p><b>A.</b> Leaky ReLU: $\\sigma(z)=z$ if $z&gt;0$ and $\\sigma(z)=\\alpha z$ if $z&lt;0$, with a small $\\alpha&gt;0$ such as $0.01$. Then the derivative on the negative side is $\\alpha$, not 0, so a later batch can still push $z$ back above 0.</p>
</div>`
},
{
id: "w11",
label: "Week 11",
title: "Momentum, ADAM and Newton",
source: "Lectures 16 and 17. First-order tricks for the valley, then second-order steps and why they break.",
html: `
<div class="callout"><b>Focus:</b> momentum fixes direction. Adaptive rates fix scale. Newton uses curvature and fails when curvature is almost zero or the Hessian is huge. Two sentences of mechanism are the whole answer.</div>

<h3>Momentum</h3>
<p>Keep a velocity. With $\\beta=0$ you get gradient descent back.</p>
$$g^{(k)}=\\nabla f(x^{(k)}),\\quad v^{(k+1)}=\\beta v^{(k)}-\\alpha g^{(k)},\\quad x^{(k+1)}=x^{(k)}+v^{(k+1)}$$
<p>$\\beta$ near 0.9 means the velocity remembers recent gradients. A direction that keeps the same sign builds up. A direction that flips sign cancels. That is why momentum crosses a flat region that stalls gradient descent, and why it can overshoot the floor of a valley.</p>
<p>Nesterov evaluates the gradient at the point you would reach if the current velocity continued, $x^{(k)}+\\beta v^{(k)}$, instead of at $x^{(k)}$. The correction is what reduces that overshoot.</p>
<div class="formula-box">
<p><b>Example Q.</b> On $f(x,y)=0.01x^2+10y^2$, started from $(-2,\\,0.15)$ with a modest step, gradient descent is still far along $x$ after 100 steps, momentum is closer, and ADAM is almost at the origin. Why can they disagree this much on a convex quadratic?</p>
<p><b>A.</b> Convexity says the minimum is global. It does not say every algorithm reaches it in the same number of steps. The condition number is 1000. Gradient descent's shared step is busy not exploding in $y$. Momentum accumulates the small $x$ gradient. ADAM also enlarges the step in $x$ because the recent $x$ gradients are small compared with $y$.</p>
</div>

<h3>Adagrad, RMSProp, ADAM</h3>
<p>Adagrad gives each coordinate its own denominator:</p>
$$s_i^{(k)}=\\sum_{j=1}^{k}(g_i^{(j)})^2,\\quad x_i \\leftarrow x_i - \\frac{\\alpha}{\\epsilon+\\sqrt{s_i^{(k)}}} g_i$$
<p>$s_i$ never decreases, so the step size falls through training and can become tiny before you arrive. That is the premature halt.</p>
<p>RMSProp replaces the sum by a decaying average $\\hat s \\leftarrow \\gamma \\hat s + (1-\\gamma) g \\odot g$, with $\\gamma$ near 0.9. Old gradients fade, so the denominator can shrink again.</p>
<p>ADAM keeps both a decaying average of the gradient (momentum, first moment) and a decaying average of the squared gradient (RMSProp, second moment), then corrects both for the fact that they start at zero. The update divides the corrected first moment by $\\epsilon$ plus the square root of the corrected second moment. One learning rate $\\alpha$ remains, but each coordinate's effective rate is different.</p>
<div class="formula-box">
<p><b>Example Q.</b> "ADAM adapts the learning rate using the Hessian, and gradient descent uses a fixed step." What is wrong, and what is the real contrast?</p>
<p><b>A.</b> ADAM does not use the Hessian. It uses the gradient and the elementwise square of the gradient. The real contrast is: gradient descent has one step size for every parameter, and ADAM has a step size per parameter, shrunk when that parameter's recent gradients have been large.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Which method is built to fix Adagrad's collapsing step, and which method is a different idea entirely?</p>
<p><b>A.</b> RMSProp, and ADAM which inherits that average. Newton is the different idea: it uses second derivatives, it does not repair Adagrad's sum.</p>
</div>

<h3>Newton</h3>
<p>In one variable the update is $x \\leftarrow x - f'(x)/f''(x)$. In several variables, $x \\leftarrow x - H(x)^{-1}\\nabla f(x)$. The step is the exact minimum of the local quadratic model. Near a strong local minimum the convergence is fast (quadratic). That is the advantage the multiple-choice part is pointing at.</p>
<p>It fails when that model is a bad description of $f$:</p>
<ul>
<li>Flat plateau: $f''$ near 0, or $H$ nearly singular. Dividing by a tiny curvature produces an enormous step, far outside the region where the quadratic was valid.</li>
<li>Saddle: the Newton direction can point uphill in some coordinates. On a non-convex loss that is common.</li>
<li>Cost: forming and solving with $H$ is too much for a large neural net. Quasi-Newton builds an approximation of $H^{-1}$ from gradients. The secant method is the one-variable version of that approximation.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> A full Newton step on a well-conditioned convex quadratic does what in exact arithmetic?</p>
<p><b>A.</b> It lands on the minimiser in one step, because the quadratic model is the function. A line search or a damped step is for when $f$ is not that quadratic, or the step would leave the region you trust.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Name the two 2026 diagnoses: Adagrad freezes while the gradient is nonzero, and Newton throws the point off a plateau.</p>
<p><b>A.</b> Adagrad: the sum of squared gradients tends to infinity, so the effective rate tends to 0. RMSProp or ADAM replaces the sum by a decaying average. Newton: the step contains $1/f''$ or $H^{-1}$, and on a plateau those blow up.</p>
</div>`
},
{
id: "w12",
label: "Week 12",
title: "Approximation algorithms",
source: "Lecture 18. Rounding proofs. Annealing and genetic algorithms are lectures 19 and 20.",
html: `
<div class="callout"><b>Focus:</b> NP-hard does not mean "give up". An approximation algorithm proves a factor. A heuristic does not. The exam wants the rounding argument for vertex cover and set cover. A design question on annealing or a genetic algorithm is weeks 13 and 14.</div>

<h3>NP, in the one sentence they want</h3>
<p>A decision problem is in NP if a proposed yes-certificate can be checked in polynomial time. It is NP-complete if it is in NP and every problem in NP reduces to it in polynomial time. NP-hard is the hardness half, used for optimisation versions as well. Integer linear programming is NP-hard. Linear programming is not. LP has polynomial algorithms. Simplex is not one of them, but that does not make LP NP-hard.</p>
<div class="formula-box">
<p><b>Example Q.</b> Algorithm $A$ is a $c$-approximation for a minimisation problem. Write the inequality.</p>
<p><b>A.</b> $A$ returns a feasible solution $S$ with $\\mathrm{cost}(S) \\le c \\cdot \\mathrm{cost}(S^*)$, where $S^*$ is optimal and $c \\ge 1$. For a maximisation problem the useful form is $\\mathrm{cost}(S) \\ge \\mathrm{cost}(S^*)/c$.</p>
</div>

<h3>Vertex cover by LP rounding</h3>
<p>Solve the LP relaxation, then set $x_v=1$ if $x_v^* \\ge 1/2$, else 0.</p>
$$\\begin{aligned}
\\text{minimise } & \\sum_v x_v \\\\
\\text{subject to } & x_u+x_v \\ge 1 && \\text{for every edge } \\{u,v\\} \\\\
& 0 \\le x_v \\le 1
\\end{aligned}$$
<ul>
<li>Feasible: each edge has $x_u^*+x_v^* \\ge 1$, so at least one endpoint is $\\ge 1/2$ and is selected.</li>
<li>Factor 2: you pay 1 for a vertex the LP paid at least $1/2$ for, so the cover costs at most $2\\,\\mathrm{OPT}_{LP}$. And $\\mathrm{OPT}_{LP} \\le \\mathrm{OPT}_{ILP}$ because this is a minimisation relaxation.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> Why not "select every vertex with $x_v^*&gt;0$", and why not "only the vertices with $x_v^*=1$"?</p>
<p><b>A.</b> Selecting every positive vertex can be far worse than twice optimal: a vertex with value $0.01$ would be paid in full. Selecting only the ones equal to 1 can miss an edge whose two ends are both $1/2$. The threshold $1/2$ is the one that is both feasible and a factor of 2.</p>
</div>

<h3>Set cover by randomised rounding</h3>
<p>Relax $x_i \\in \\{0,1\\}$ to $0 \\le x_i \\le 1$.</p>
$$\\begin{aligned}
\\text{minimise } & \\sum_i c_i x_i \\\\
\\text{subject to } & \\sum_{i:\\, e \\in S_i} x_i \\ge 1 && \\text{for each element } e \\\\
& x_i \\in \\{0,1\\}
\\end{aligned}$$
<p>Pick set $i$ with probability $x_i^*$. In expectation the cost equals the LP cost, which is good. Feasibility is not guaranteed: an element covered fractionally by several sets is missed with probability $\\prod (1-x_i^*) \\le e^{-\\sum x_i^*} \\le 1/e$.</p>
<p>Repeat $\\log n$ independent rounds and take the union, or pick set $i$ with probability $\\min(1,\\, x_i^* \\log n)$. The expected cost grows by that $\\log n$ factor, and the chance an element is missed becomes small. Since $\\mathrm{OPT}_{LP} \\le \\mathrm{OPT}$, the expected cost is at most $\\log n$ times optimal. That is the split the 2026 mark scheme uses: feasibility is the boost, and the ratio is "the same factor multiplies the cost".</p>
<div class="formula-box">
<p><b>Example Q.</b> The fractional solution on three sets is $(0,\\,1/10,\\,9/10)$. Which set should randomised rounding prefer, and which should it never pick?</p>
<p><b>A.</b> It prefers set 3, picks set 2 rarely, and never picks set 1, because a probability of 0 stays 0. One draw can still miss an element. That is why a single round is not yet an algorithm with a proved cover.</p>
</div>

<h3>Facility location, the ILP in the briefing</h3>
<p>Open a subset of facilities and connect every client to an open facility. Opening facility $f$ costs $c_f$. Connecting client $j$ to $f$ costs $d_{fj}$.</p>
$$\\begin{aligned}
\\text{minimise } & \\sum_f c_f y_f + \\sum_f \\sum_j d_{fj} x_{fj} \\\\
\\text{subject to } & \\sum_f x_{fj} = 1 && \\text{for each client } j \\\\
& x_{fj} \\le y_f && \\text{for every facility } f \\text{ and client } j \\\\
& y_f, x_{fj} \\in \\{0,1\\}
\\end{aligned}$$
<div class="formula-box">
<p><b>Example Q.</b> Use the set-cover idea to sketch an approximation algorithm. A clean design is enough. You are not expected to prove the best known factor.</p>
<p><b>A.</b> Solve the LP relaxation. Open facility $f$ independently with probability $\\min(1,\\, y_f^* \\log |C|)$. Assign each client to the cheapest open facility among those with $x_{fj}^*&gt;0$. If a client has none, repeat the trial.</p>
<p>Feasibility uses the same estimate as set cover: $\\sum_f x_{fj}^*=1$ and $x_{fj}^* \\le y_f^*$, so boosting by $\\log |C|$ makes it unlikely that every facility in the client's support stays closed. The expected opening cost is at most $\\log |C|$ times the LP opening cost. Connection cost stays on the order of the LP connection cost if you assign inside the support. The LP is a lower bound, so the whole thing is an $O(\\log |C|)$ approximation in expectation.</p>
</div>

<p>Annealing and genetic algorithms are not approximation algorithms. They have no proved factor. The designs, the acceptance probability, and the operators are weeks 13 and 14.</p>

<h3>Constraint programming, if it is asked</h3>
<p>ILP insists on linear inequalities and uses the LP relaxation as a bound inside branch and bound. Constraint programming allows constraints such as "all different" directly, and it searches by propagating domains: if exam A is fixed in slot 1, every exam that shares a student loses slot 1 before you branch. CP is naturally a feasibility engine. Proving optimality needs an objective bound on top. Two sentences of that contrast are a 10-mark answer.</p>`
},
{
id: "w13",
label: "Week 13",
title: "Simulated annealing",
source: "Lecture 19. One solution, a temperature, and a probability of moving uphill.",
html: `
<div class="callout"><b>Focus:</b> hill descent stops at the first local optimum. Annealing sometimes accepts a worse neighbour, with probability $e^{-\\Delta C/T}$, and $T$ falls. A design answer names the neighbourhood, the cost, and the cooling schedule.</div>

<h3>Where it sits</h3>
<p>A heuristic is a problem-specific rule of thumb. Nearest neighbour for TSP is one: start at a city, repeatedly visit the closest unvisited city, then return. A metaheuristic is a problem-independent framework you fill in. Simulated annealing is one. It does not prove a factor of the optimum. That is what week 12 is for. Use annealing when you cannot design an approximation algorithm and a good feasible solution is enough.</p>
<p>Simplex is also a local search. Its neighbourhood is one pivot. Annealing's neighbourhood is whatever small change you define for the problem.</p>

<h3>Hill descent, and why it is not enough</h3>
<p>Greedy local search only moves from $x$ to a neighbour $x'$ when $c(x') \\le c(x)$. That is hill descent for a minimisation. It finds a local optimum and then never leaves. If the cost has several local optima, the one you found need not be global.</p>
<div class="formula-box">
<p><b>Example Q.</b> You are at a tour that is the best among all 2-changes of itself, and a much shorter tour exists elsewhere. What does hill descent do on the next step, and what does annealing still have a chance of doing?</p>
<p><b>A.</b> Hill descent stays. Every neighbour is worse, so the test $c(x') \\le c(x)$ fails. Annealing can still move to a worse neighbour, with a probability that depends on how much worse it is and on the current temperature.</p>
</div>

<h3>The acceptance rule</h3>
<p>Pick a neighbour $x'$ of the current solution $x$. Let $\\Delta C = c(x') - c(x)$.</p>
<ul>
<li>If $\\Delta C \\le 0$, always move. The neighbour is better, or at least as good.</li>
<li>If $\\Delta C &gt; 0$, move with probability $e^{-\\Delta C/T}$.</li>
</ul>
<p>The physical picture is annealing a metal. Slow cooling makes a low-energy crystal. Fast cooling freezes in defects. Kirkpatrick's map is: a state of the metal is a feasible solution, energy is cost, a change of state is a neighbour, temperature is the control parameter, and the frozen state is the solution you return. The Boltzmann constant is dropped. You only need the exponential.</p>
<table>
<tr><th>$\\Delta C / T$</th><th>Probability of accepting the uphill move</th></tr>
<tr><td>0.1</td><td>0.905</td></tr>
<tr><td>0.5</td><td>0.607</td></tr>
<tr><td>1</td><td>0.368</td></tr>
<tr><td>2</td><td>0.135</td></tr>
<tr><td>5</td><td>0.007</td></tr>
</table>
<div class="formula-box">
<p><b>Example Q.</b> $T = 10$. One neighbour is worse by 0.1, another by 5. What are the acceptance probabilities, roughly, and what changes at $T = 0.8$?</p>
<p><b>A.</b> At $T = 10$, $e^{-0.1/10} \\approx 0.99$ and $e^{-5/10} \\approx 0.607$. Even a large uphill step is more likely to be accepted than not. At $T = 0.8$, the small step is still likely ($e^{-0.1/0.8} \\approx 0.88$) and the large step is almost refused ($e^{-5/0.8} \\approx 0.002$). High $T$ explores. Low $T$ only tolerates tiny mistakes.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> The lecture's TSP run starts at tour $1$-$2$-$3$-$4$-$5$-$6$-$7$-$1$ with cost 69 and $T = 13.8$. A later neighbour has cost 66 and the current cost is 64. Do you accept it for certain?</p>
<p><b>A.</b> No. $\\Delta C = 66 - 64 = 2 &gt; 0$, so you accept with probability $e^{-2/13.8} \\approx 0.865$. You draw a random number. A downhill step in the same run, cost 64 against a current cost of 65, is accepted for certain because $\\Delta C \\le 0$.</p>
</div>

<h3>What you have to choose</h3>
<p>Generic choices can be tuned without knowing the problem: initial temperature $T_I$, temperature length $T_L$ (iterations at one temperature), cooling function, stopping rule. Problem-specific choices need the problem: neighbourhood, cost, initial solution.</p>
<ul>
<li><b>Initial temperature.</b> High enough that the final solution does not depend on the start. $T_I$ should be large compared with a typical $\\Delta C$, so uphill moves happen freely at the beginning.</li>
<li><b>Temperature length.</b> Long enough to look around the neighbourhood at that temperature, a rough steady state. A tiny neighbourhood does not need a huge $T_L$. Spend longer at low temperatures: raise $T_L$ as $T$ falls.</li>
<li><b>Cooling.</b> Usually $f(T) = aT$ with $0.8 \\le a \\le 0.99$, and $a$ often near 0.99. A fast drop finishes sooner and is more likely to freeze in a poor local minimum. One extreme in the slides is a single trial per temperature and $a = 0.99999$.</li>
<li><b>Stop</b> when a final temperature is reached, or several trials pass with no accepted move, or several trials pass with no improvement in the best solution so far, or a fixed iteration budget is used up.</li>
<li><b>Start</b> at random, or at any solution that already looks cheap. Repeat from several starts.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> The exam asks what to keep in mind for the initial temperature, the temperature length, the cooling ratio and the final temperature. Give one sentence each.</p>
<p><b>A.</b> Initial temperature high enough that most uphill moves are accepted, so the start does not trap you. Temperature length long enough to search at that temperature, and longer once $T$ is small. Cooling ratio close to 1, so the shift from exploration to settling is slow. Final temperature low enough that a large uphill move is almost never accepted.</p>
</div>

<h3>A good neighbourhood</h3>
<p>A move should be a small change, cheap to apply. A sequence of moves should be able to reach any feasible solution from any other. The cost of a neighbour should be computable from the current cost, not from scratch.</p>
<p>For TSP the lecture uses 2-change. Delete two edges that are not next to each other, reverse the path between them, and reconnect. On the tour $A$-$B$-$E$-$D$-$C$-$A$, deleting $(A,B)$ and a non-adjacent edge isolates $B$-$E$-$D$. Reversing that piece gives $A$-$D$-$E$-$B$-$C$-$A$.</p>
$$C(x') = C(x) - \\big(d(v_i,v_{i+1}) + d(v_j,v_{j+1})\\big) + \\big(d(v_i,v_j) + d(v_{i+1},v_{j+1})\\big)$$
<p>Four arithmetic operations. Subtract the two deleted edges, add the two new ones.</p>
<div class="formula-box">
<p><b>Example Q.</b> Current tour $1$-$2$-$3$-$4$-$5$-$6$-$7$-$1$ has cost 69. You delete edges $(2,3)$ and $(4,5)$, of lengths 8 and 11, and the new edges $(2,4)$ and $(3,5)$ have lengths 12 and 3. What is the neighbour's cost?</p>
<p><b>A.</b> $69 - (8+11) + (12+3) = 65$. You do not add up the whole tour again.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> The graph is not complete. A 2-change proposes an edge that does not exist. What do you do?</p>
<p><b>A.</b> Reject that neighbour and draw another. The move has to stay inside the feasible set. The lecture flags this for TSP on a road network, where not every pair of cities has a direct link.</p>
</div>

<h3>Design questions from the papers</h3>
<div class="formula-box">
<p><b>Example Q.</b> Knapsack: utilities, weights, capacity $W$, maximise utility. Give a start, a neighbourhood and a cost.</p>
<p><b>A.</b> Start from the empty packing. A neighbour flips one item in or out. Energy is minus total utility, plus a penalty larger than any possible utility if the weight exceeds $W$. Without that penalty the search prefers illegal packings. A neighbourhood that only adds an item when it fits needs no penalty, but then one flip cannot reach every packing.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> $E$ exams, $T$ slots, $K$ slots a day. $C_{ij}$ students sit both exam $i$ and exam $j$. Nobody may share a slot. Sharing a day should be rare. Design the three problem-specific pieces.</p>
<p><b>A.</b> A state is an array $S$ of length $E$, with $S[i]$ the slot of exam $i$. Energy is a large weight times $\\sum C_{ij}$ over pairs in the same slot, plus a small weight times $\\sum C_{ij}$ over pairs on the same day in different slots. A neighbour moves one exam to a different slot. Swapping the slots of two exams is an acceptable alternative.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> "Annealing keeps a population and is guaranteed to find the global optimum if you wait long enough." What is wrong?</p>
<p><b>A.</b> It keeps one current solution, and a separate best-so-far. There is no finite-time guarantee. A proved factor is an approximation algorithm. Annealing is a heuristic.</p>
</div>`
},
{
id: "w14",
label: "Week 14",
title: "Genetic algorithms",
source: "Lecture 20. A population, fitness, and three operators: selection, crossover, mutation.",
html: `
<div class="callout"><b>Focus:</b> you maximise a fitness, not a cost. For a new problem the marks are the encoding and the three operators. On a TSP the operators have to keep the child a tour.</div>

<h3>The loop</h3>
<p>Holland's genetic algorithm keeps a population of chromosomes, each one a candidate solution. A fitness function $f$ is the thing you maximise. If the original problem is a minimisation, fitness can be minus the cost, or any strictly decreasing function of the cost. Higher fitness is better.</p>
<ol>
<li>Choose an encoding and a fitness. Build an initial population of $n$ chromosomes, usually at random.</li>
<li>While you have not stopped: score every chromosome, then build $n$ offspring. Each pair is drawn with replacement, crossed with probability $p_c$ at a random cut (or copied unchanged if crossover does not fire), then mutated at each gene with probability $p_m$.</li>
<li>The offspring replace the current population.</li>
</ol>
<div class="formula-box">
<p><b>Example Q.</b> Bit strings, and you want a string of all ones. What fitness does the lecture use?</p>
<p><b>A.</b> $f(x)$ is the number of ones in $x$. Then $f(11010010) = 4$, and the unique maximum is the string of $m$ ones.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> How large should the initial population be?</p>
<p><b>A.</b> Large enough that every gene value appears at every position somewhere in the population. Crossover cannot invent a value that nobody has. The lecture's figure is that for binary strings of length 50, a population of 18 already makes this likely. Longer encodings need larger populations.</p>
</div>

<h3>Fitness-proportionate selection</h3>
<p>The expected number of times chromosome $x$ is chosen as a parent is its fitness divided by the average fitness of the population. With $n$ individuals and $P$ the current population,</p>
$$\\frac{f(x)}{\\bar f} = \\frac{n\\, f(x)}{\\sum_{y \\in P} f(y)}$$
<p>Parents are drawn with replacement, so the same chromosome can be a parent more than once. The lecture's population of four strings has fitnesses 2, 6, 1 and 3. The sum is 12 and the average is 3.</p>
<table>
<tr><th>Chromosome</th><th>Fitness</th><th>Expected times chosen</th></tr>
<tr><td>$00000110$</td><td>2</td><td>$8/12 \\approx 0.67$</td></tr>
<tr><td>$11101110$</td><td>6</td><td>$24/12 = 2$</td></tr>
<tr><td>$00100000$</td><td>1</td><td>$4/12 \\approx 0.33$</td></tr>
<tr><td>$00110100$</td><td>3</td><td>$12/12 = 1$</td></tr>
</table>
<div class="formula-box">
<p><b>Example Q.</b> In that population, which string is expected to be a parent twice as often as a typical one, and which is expected less than once?</p>
<p><b>A.</b> $11101110$ has expected count 2, against an average of 1. $00100000$ has expected count about $0.33$, and $00000110$ about $0.67$. Both are below once.</p>
</div>
<p>Tournament selection is the other operator in the lecture. Draw $k$ chromosomes at random, usually $k = 2$, keep the fitter one, put them back, and repeat until you have $n$ parents. You do not need the sum of the fitnesses.</p>

<h3>Crossover and mutation on bit strings</h3>
<p>One-point crossover picks one cut and swaps the tails. Two-point crossover picks two cuts and swaps the middle. Both happen only with probability $p_c$. In the worked example $p_c = 0.7$ and $p_m = 0.001$. If the coin says "no crossover", the two offspring are copies of the two parents, and mutation is still applied.</p>
<p>Mutation flips each bit independently with probability $p_m$. It is not there only to "add variety".</p>
<ul>
<li>If a position has the same bit in every chromosome, crossover can never change it.</li>
<li>Mutation can put the missing bit back, so every string stays reachable.</li>
<li>Without it the population can lock onto a local optimum. That is premature convergence.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> The worked generation selects parents and produces a new population whose best fitness is 5. The old best, fitness 6, has disappeared, but the average fitness has gone up. Is that a failure?</p>
<p><b>A.</b> It is a real risk of replacing the whole population: you can lose the best individual. The lecture still calls the step progress because the average rose, and repeating the loop can reach the all-ones string. If you do not want to lose the best, use elitism: copy the fittest chromosome straight into the next population, and fill the other $n-1$ places with offspring.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> $p_m = 0$ and every chromosome has a 0 in position 3. Can the all-ones string still appear?</p>
<p><b>A.</b> No. Crossover only rearranges bits that are already there. Position 3 stays 0 forever. That is the exam point about a mutation rate of zero.</p>
</div>

<h3>TSP needs different operators</h3>
<p>A chromosome that is a sequence of cities is a permutation. One-point or two-point crossover swaps a block and can repeat a city and drop another, so the child is not a tour. The lecture's operators for TSP are different.</p>
<ul>
<li><b>Reverse sequence mutation.</b> Pick two positions and reverse the segment between them. $[A\\, B\\, C\\, D\\, E\\, F]$ becomes $[A\\, E\\, D\\, C\\, B\\, F]$. The result is still a tour. This is the same idea as a 2-change.</li>
<li><b>Edge recombination</b> (Whitley). Build a list, for each city, of the cities next to it in either parent. Grow the child by always preferring the unused neighbour that itself has the shortest remaining list, so you use parental edges and do not get stuck as often. If the current city has no unused neighbour, jump to a random unused city. The child is a tour built mostly from edges the parents already used.</li>
</ul>
<div class="formula-box">
<p><b>Example Q.</b> The Spring 2024/25 paper asks why two-point crossover is a poor operator for a TSP tour. Answer it, and name what the lecture uses instead.</p>
<p><b>A.</b> The swapped middle segment can repeat a city that is already in the head or the tail, and omit another, so the child is not a permutation. Use edge recombination to inherit edges, and reverse sequence mutation to alter a tour without breaking it.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Apply reverse sequence mutation to $[A\\, B\\, C\\, D\\, E\\, F]$ with the cuts after $A$ and before $F$.</p>
<p><b>A.</b> $[A\\, E\\, D\\, C\\, B\\, F]$. Every city appears once. The segment $B$-$C$-$D$-$E$ was reversed.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> "Both annealing and a genetic algorithm keep a population, and both find the global optimum if you run them long enough." Correct it.</p>
<p><b>A.</b> Annealing keeps one current solution. A genetic algorithm keeps a population, and the new population is built by selection, crossover and mutation. Neither has a finite-time guarantee of the global optimum.</p>
</div>

<h3>What a design answer contains</h3>
<p>Encoding, fitness, selection, crossover, mutation. One sentence each is enough unless the question asks you to run a generation by hand. For a bit-string problem, fitness-proportionate or tournament selection, one-point or two-point crossover, and bit-flip mutation are the lecture defaults. For a permutation, say why those crossovers fail and use edge recombination plus a reversal.</p>`
}
];
