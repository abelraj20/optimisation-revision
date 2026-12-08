"""Worked solutions for COMP47790 papers 23, 24 and 25.

The layout follows the 2025/26 answer sheet: each part has a Solution
block, and longer parts say what each group of marks is for.
These are revision solutions, not an official UCD mark scheme.
"""

from pathlib import Path

from reportlab.lib.enums import TA_JUSTIFY
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Preformatted, KeepTogether, HRFlowable,
)

pdfmetrics.registerFont(TTFont("Body", r"C:\Windows\Fonts\arial.ttf"))
pdfmetrics.registerFont(TTFont("Body-Bold", r"C:\Windows\Fonts\arialbd.ttf"))
pdfmetrics.registerFont(TTFont("Mono", r"C:\Windows\Fonts\consola.ttf"))

OUT = Path(__file__).resolve().parent / "answers"

styles = {
    "h1": ParagraphStyle(
        "h1", fontName="Body-Bold", fontSize=14, leading=18, spaceAfter=2,
    ),
    "sub": ParagraphStyle(
        "sub", fontName="Body", fontSize=9.5, leading=13, spaceAfter=6, textColor="#333333",
    ),
    "h2": ParagraphStyle(
        "h2", fontName="Body-Bold", fontSize=12, leading=15, spaceBefore=8, spaceAfter=3,
    ),
    "h3": ParagraphStyle(
        "h3", fontName="Body-Bold", fontSize=10.5, leading=13, spaceBefore=6, spaceAfter=2,
    ),
    "body": ParagraphStyle(
        "body", fontName="Body", fontSize=9.5, leading=12.5, spaceAfter=3, alignment=TA_JUSTIFY,
    ),
    "sol": ParagraphStyle(
        "sol", fontName="Body", fontSize=9.5, leading=12.5, spaceBefore=1, spaceAfter=2,
    ),
    "mark": ParagraphStyle(
        "mark", fontName="Body", fontSize=9, leading=12, spaceAfter=2, textColor="#222222",
    ),
    "foot": ParagraphStyle(
        "foot", fontName="Body", fontSize=8, leading=10, textColor="#555555",
    ),
}
mono = ParagraphStyle("mono", fontName="Mono", fontSize=8, leading=10)


def P(text, style="body"):
    return Paragraph(text, styles[style])


def block(items):
    """Keep a short question together. Long ones may still split."""
    return KeepTogether(items)


def build(filename, title, subtitle, flow):
    path = OUT / filename
    doc = SimpleDocTemplate(
        str(path), pagesize=A4,
        leftMargin=16 * mm, rightMargin=16 * mm,
        topMargin=14 * mm, bottomMargin=14 * mm,
        title=title,
    )

    def footer(canvas, doc_):
        canvas.saveState()
        canvas.setFont("Body", 8)
        canvas.setFillColorRGB(0.3, 0.3, 0.3)
        canvas.drawString(16 * mm, 8 * mm, "Revision solutions, in the style of the 2025/26 answer sheet. Not an official UCD paper.")
        canvas.drawRightString(A4[0] - 16 * mm, 8 * mm, f"Page {doc_.page}")
        canvas.restoreState()

    story = [
        P(title, "h1"),
        P(subtitle, "sub"),
        HRFlowable(width="100%", thickness=0.6, color="#888888", spaceAfter=6),
        P("Answer Question 1 and any two of Questions 2, 3 and 4, unless the cover of that year says otherwise. Multiple-choice parts expect the option letter only, unless the question says to explain.", "body"),
    ]
    story.extend(flow)
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    print("wrote", path)


def paper_23():
    f = []
    f.append(P("Question 1 (40 marks)", "h2"))

    f.append(P("(a) [4] Binary constraints on x and y.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("(i) Exactly one selected: x + y = 1.", "body"))
    f.append(P("(ii) At most one selected: x + y &le; 1.", "body"))
    f.append(P("(iii) If x is selected then y is selected: x &le; y.", "body"))
    f.append(P("(iv) If x is selected then y is not: x + y &le; 1.", "body"))
    f.append(P("One mark each. Equivalent forms are fine, for example y &ge; x for (iii). No prose is required.", "mark"))

    f.append(P("(b) [4] Maximisation, and P' is P plus one constraint. Select all that apply.", "h3"))
    f.append(P("<b>Solution: (a) and (c) and (d).</b>", "sol"))
    f.append(P("(a) is true. The feasible region only shrinks, so the maximised value cannot rise: x* &ge; y*.", "body"))
    f.append(P("(b) is the same claim reversed, so it is false.", "body"))
    f.append(P("(c) is true. A point that survives the extra constraint was already feasible for P.", "body"))
    f.append(P("(d) is true. If the old optimum is still feasible, nothing better existed before and nothing new has been added, so it stays optimal.", "body"))
    f.append(P("No justification is expected. Partial credit by selection, in the same way as the 2025/26 sheet.", "mark"))

    f.append(P("(c) [4] A feasible primal point is known. Which dual outcomes are possible?", "h3"))
    f.append(P("<b>Solution: (a) and (b). Not (c).</b>", "sol"))
    f.append(P("(a) The dual can have a finite optimum. That is what happens when this feasible primal is also bounded.", "body"))
    f.append(P("(b) The dual can be infeasible. That is what happens when the primal is unbounded: no dual multiplier can cap a primal that improves forever.", "body"))
    f.append(P("(c) The dual cannot be unbounded. For a maximisation primal the dual is a minimisation, and weak duality says every dual feasible value sits above every primal feasible value. An unbounded dual would drive that bound below the feasible primal point you were given.", "body"))

    f.append(P("(d) [4] The right-hand side moves, but stays inside its sensitivity range. What is unchanged?", "h3"))
    f.append(P("<b>Solution: (a) only.</b>", "sol"))
    f.append(P("The range is defined as the changes that keep the same basis, so the composition of the basis is unchanged.", "body"))
    f.append(P("The basic values are B<sup>-1</sup>b, so they move when b moves. The objective is c<sub>B</sub> B<sup>-1</sup>b, so it moves too. (b) and (c) change.", "body"))

    f.append(P("(e) [4] Convex sets. Select all that apply.", "h3"))
    f.append(P("<b>Solution: (a), (c) and (d). Not (b).</b>", "sol"))
    f.append(P("(a) The intersection of convex sets is convex.", "body"))
    f.append(P("(b) The union need not be. Two disjoint disks are a counterexample.", "body"))
    f.append(P("(c) A high-dimensional rectangle is an intersection of slabs, one per coordinate, so it is convex.", "body"))
    f.append(P("(d) On a convex set, a local minimum of a convex function is global.", "body"))

    f.append(P("(f) [4] Maximise x1 + x2 subject to x1 - x3 &le; 4, x1 + x2 &ge; 2, x1 + x3 &le; -1, all variables &ge; 0.", "h3"))
    f.append(P("<b>Solution: (a) infeasible.</b>", "sol"))
    f.append(P("x1 &ge; 0 and x3 &ge; 0, so x1 + x3 &ge; 0. That cannot be &le; -1. No simplex run is needed. This is the 'read the constraints' case from the briefing.", "body"))

    f.append(P("(g) [4] Maximisation ILP value w*, LP relaxation value v*, feasible dual value y*. Explain briefly.", "h3"))
    f.append(P("<b>Solution: (a) w* &le; v* &le; y*.</b>", "sol"))
    f.append(P("Every integer-feasible point is feasible for the relaxation, and this is a maximisation, so the integer optimum cannot exceed the relaxation: w* &le; v*.", "body"))
    f.append(P("The dual of a maximisation LP is a minimisation. Any feasible dual value is an upper bound on every primal feasible value, including the LP optimum, so v* &le; y*.", "body"))
    f.append(P("Two sentences are the explanation the question asks for. The option letter alone would be short of the wording 'briefly explain'.", "mark"))

    f.append(P("(h) [4] The dual D is infeasible. What can the primal P be? Explain briefly.", "h3"))
    f.append(P("<b>Solution: (a) and (b). Not (c) or (d).</b>", "sol"))
    f.append(P("If both problems had optima they would be equal, so an optimal P would force an optimal D. That rules out (c), and it rules out the 'or optimal' clause in (d).", "body"))
    f.append(P("What remains is the standard split: P infeasible (both sides infeasible) or P unbounded (an unbounded primal has an infeasible dual). Both happen.", "body"))

    f.append(P("(i) [4] Select all that apply.", "h3"))
    f.append(P("<b>Solution: (a), (c) and (d). Not (b).</b>", "sol"))
    f.append(P("(a) Newton uses the local quadratic model, so once you are close and the Hessian is well behaved the error squares each step.", "body"))
    f.append(P("(b) is false. The search direction is the difference between gradient descent, Newton and coordinate descent.", "body"))
    f.append(P("(c) is true. Those methods are used on machine learning losses that are not convex. Convexity is a guarantee, not a precondition for running the method.", "body"))
    f.append(P("(d) The secant method replaces the second derivative by a difference of first derivatives. That is the one-variable quasi-Newton step.", "body"))

    f.append(P("(j) [4] LP relaxation and the ILP. Select all that apply.", "h3"))
    f.append(P("<b>Solution: (a), (c) and (d). Not (b).</b>", "sol"))
    f.append(P("(a) An integer optimum of the relaxation is feasible for the ILP and at least as good as every other relaxation-feasible point, so it is optimal for the ILP.", "body"))
    f.append(P("(b) is false. A fractional point can be the only point in the relaxation.", "body"))
    f.append(P("(c) Integer points satisfy the linear inequalities.", "body"))
    f.append(P("(d) is true. Example: maximise x1 subject to x1 - 2x2 = 1/2, x &ge; 0. Over the reals this is unbounded. Over the integers the left side is an integer and cannot equal 1/2.", "body"))

    f.append(P("Question 2 (30 marks)", "h2"))
    f.append(P("(a) [10] Phase 1 for: maximise x1 + 3x2, 2x1 - 2x2 = 1, x1 + x2 &ge; 5, x &ge; 0.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("(0, 0) fails both constraints, so there is no slack basis. Standard form, with a surplus s &ge; 0 and artificials a1, a2 &ge; 0:", "body"))
    f.append(Preformatted(
        "2x1 - 2x2 + a1         = 1\n"
        " x1 +  x2 - s  + a2    = 5",
        mono))
    f.append(P("Phase 1 maximises w = -a1 - a2. Pricing the artificials out of the objective gives the tableau below. Columns are x1, x2, s, a1, a2, and the right-hand side.", "body"))
    f.append(Preformatted(
        "basis   x1   x2    s   a1   a2    RHS\n"
        "a1       2   -2    0    1    0      1\n"
        "a2       1    1   -1    0    1      5\n"
        "w       -3    1    1    0    0     -6",
        mono))
    f.append(P("Most negative entry is x1. Ratios: row a1 gives 1/2, row a2 gives 5. Enter x1, leave a1.", "body"))
    f.append(Preformatted(
        "basis   x1   x2    s    a1   a2     RHS\n"
        "x1       1   -1    0   1/2    0     1/2\n"
        "a2       0    2   -1  -1/2    1     9/2\n"
        "w        0   -2    1   3/2    0    -9/2",
        mono))
    f.append(P("Enter x2. The x1 row has a negative entry in that column, so it is not a candidate. The a2 row gives the ratio (9/2)/2 = 9/4. Leave a2.", "body"))
    f.append(Preformatted(
        "basis   x1   x2    s    a1   a2    RHS\n"
        "x1       1    0  -1/2   1/4  1/2   11/4\n"
        "x2       0    1  -1/2  -1/4  1/2    9/4\n"
        "w        0    0    0     1    1      0",
        mono))
    f.append(P("w = 0 and both artificials are nonbasic, so this is feasible for the original LP: x1 = 11/4, x2 = 9/4, s = 0. Check: 2(11/4) - 2(9/4) = 1, and 11/4 + 9/4 = 5. Phase 2 would start from this basis after deleting the artificial columns. The question stops at phase 1.", "body"))
    f.append(P("Marks in the style of the 2025/26 simplex part: equations and artificials (3), first pivot with ratios (3), second pivot (3), reading a feasible point and the zero artificial sum (1). A wrong but consistent pivot still earns the row operations that follow from it.", "mark"))

    f.append(P("(b) [10] NP-completeness, and the meaning of a c-approximation.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("(i) A decision problem is NP-complete when it is in NP (a yes answer has a certificate that can be checked in polynomial time) and every problem in NP reduces to it in polynomial time. Linear programming is not NP-hard: it can be solved in polynomial time. Integer linear programming is NP-hard.", "body"))
    f.append(P("(ii) For a minimisation problem, A returns a feasible S with cost(S) &le; c · cost(S*), where S* is optimal and c &ge; 1. (About 5 marks for (i), including both the LP and the ILP claim, and about 5 for the inequality in (ii).)", "mark"))

    f.append(P("(c) [10] Convex problems, and local search.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("(i) A problem is convex when the objective is a convex function and the feasible set is a convex set, in the minimisation form. Convex example: minimise x<sup>2</sup>, or any linear programme. Non-convex example: minimise -x<sup>2</sup> on [-1, 1], or an integer programme whose feasible points are isolated.", "body"))
    f.append(P("(ii) Local search starts at a feasible solution and moves to a neighbour with better cost until no neighbour improves it. It stops at a local optimum. Simplex is a local search. The neighbourhood of a basic feasible solution is the set of bases reached by one pivot, which are the adjacent vertices of the polyhedron.", "body"))

    f.append(P("Question 3 (30 marks)", "h2"))
    f.append(P("(a) [10] Does simplex always terminate? Can it cycle?", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Not with every pivot rule. There are finitely many bases, so the only way to run forever is to repeat one. When a vertex is degenerate, several bases describe it and the objective does not improve, so a pivot rule can cycle through those bases.", "body"))
    f.append(P("With an anti-cycling rule (Bland's smallest-index rule, or a lexicographic rule) the objective cannot cycle, so simplex reaches an optimal basis or reports unboundedness after finitely many pivots. Finite is not the same as polynomial: the worst case is exponential.", "body"))

    f.append(P("(b) [10] Maximum matching as an ILP.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("For each edge e let x<sub>e</sub> be 1 if e is in the matching and 0 otherwise.", "body"))
    f.append(P("Maximise the sum of x<sub>e</sub> over all edges. That is the number of edges in the matching.", "body"))
    f.append(P("For each vertex v, the sum of x<sub>e</sub> over edges incident to v is at most 1. Two selected edges then cannot share a vertex, which is the definition of a matching. Every matching gives a feasible 0/1 point with the same objective, and every feasible 0/1 point is a matching, so an optimal solution of the ILP is a maximum matching.", "body"))
    f.append(P("About 3 marks for the variables, 2 for the objective, 5 for the degree constraints and the one-sentence justification.", "mark"))

    f.append(P("(c) [10] Trouble with gradient descent, and what ADAM is doing.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("1. A single learning rate is shared by every coordinate. On a badly scaled valley the steep side oscillates unless the rate is tiny, and then the flat side crawls. The rate is also easy to set too high (the loss bounces) or too low (it stalls). The method only uses the gradient, so it has no model of curvature, and on a non-convex loss it can stop at a poor local minimum or a saddle.", "body"))
    f.append(P("2. ADAM keeps a decaying average of the gradient, which is momentum, and a decaying average of the squared gradient, which is the RMSProp scaling. Each parameter is then stepped by the first of those divided by the square root of the second, after a bias correction because both averages start at zero. It is popular because one default step size works across coordinates that move on different scales, and because the momentum term crosses flat regions that stall plain gradient descent. It does not need the Hessian.", "body"))

    f.append(P("Question 4 (30 marks)", "h2"))
    f.append(P("(a) [10] Dual of: minimise x1 + 2x2 + x3 + 3x4, subject to 4x1 + 2x2 + 3x3 + 2x4 = 20, 2x1 + x2 + x3 + x4 &ge; 16, x1 - 2x2 + 2x3 + 4x4 &le; 10, with x1 &le; 0, x2 &ge; 0, x3 &ge; 0, x4 free.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("The dual is a maximisation. Objective: maximise 20y1 + 16y2 + 10y3.", "body"))
    f.append(P("Dual constraints, one per primal variable. Because x1 &le; 0 its constraint is a &ge;. Because x2 and x3 are &ge; 0 their constraints are &le;. Because x4 is free its constraint is an equality.", "body"))
    f.append(Preformatted(
        "4y1 + 2y2 +  y3  >=  1\n"
        "2y1 +  y2 - 2y3  <=  2\n"
        "3y1 +  y2 + 2y3  <=  1\n"
        "2y1 +  y2 + 4y3   =  3",
        mono))
    f.append(P("Signs: y1 is free (equality row), y2 &ge; 0 (a &ge; row in a minimisation), y3 &le; 0 (a &le; row in a minimisation).", "body"))
    f.append(P("(ii) An LP with an infeasible dual: maximise x1 subject to x1 &ge; 0. The primal is unbounded. There is no primal constraint that can build a positive coefficient on x1 in the dual, so the dual constraint for x1 is impossible (0 &ge; 1).", "body"))
    f.append(P("About 6 marks for the dual, split as on the 2025/26 sheet (objective, constraints, signs), and about 4 for any unbounded primal, or any primal whose dual system is contradictory.", "mark"))

    f.append(P("(b) [10] Slab, rectangle, union of two rectangles.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("A slab is the intersection of two opposite half-spaces, {a<sup>T</sup>x &ge; &alpha;} and {a<sup>T</sup>x &le; &beta;}. Each half-space is convex and the intersection of convex sets is convex.", "body"))
    f.append(P("A rectangle is a slab in x1 and a slab in x2. Again an intersection of convex sets, so convex.", "body"))
    f.append(P("The union of two rectangles need not be convex. Take [0, 1] x [0, 1] and [3, 4] x [0, 1]. The midpoint of (1, 0) and (3, 0) is (2, 0), which is in neither rectangle. A set that misses a midpoint of two of its points is not convex.", "body"))

    f.append(P("(c) [10] Annealing for knapsack, and six genetic operators.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("(i) Representation: a 0/1 vector, one bit per item. Start from the empty knapsack, which is feasible. Neighbourhood: flip one bit. Energy: minus total utility, plus a penalty larger than any possible utility if the weight exceeds the capacity. Minimising that energy is the same as maximising utility among feasible packings, while still allowing a temporary illegal neighbour.", "body"))
    f.append(P("(ii) Selection: tournament (keep the better of a random small group) and roulette (probability proportional to fitness). Mutation: bit flip, and swap of two positions. Crossover: one-point (exchange the tails after a single cut) and two-point (exchange the segment between two cuts).", "body"))
    f.append(P("About 5 marks for a feasible start, a move, and a cost that punishes overweight. About 5 for six named operators, two of each kind, with a few words on what they do.", "mark"))
    build("comp47790_23_solutions.pdf",
          "COMP47790 Optimisation. Solutions for Spring 2022/23.",
          "File comp47790_23.pdf. Two hours. Question 1 is 40 marks. Questions 2, 3 and 4 are 30 marks each. One A4 sheet of notes was allowed that year.",
          f)


def paper_24():
    """comp47790_24.pdf is the Autumn 2025/26 paper."""
    f = []
    f.append(P("Question 1 (30 marks)", "h2"))

    f.append(P("(a) [5] Feasible region of an LP. Select all that are always true.", "h3"))
    f.append(P("<b>Solution: (a) only.</b>", "sol"))
    f.append(P("(a) is true. The region is an intersection of half-spaces, so it is convex.", "body"))
    f.append(P("(b) is false. A linear objective on a polyhedron is optimal at a vertex, not at the centroid.", "body"))
    f.append(P("(c) is not always true. It would be true if an optimum existed. A feasible unbounded LP, for example maximise x1 subject to x1 &ge; 0, has no optimal solution at all.", "body"))
    f.append(P("(d) is false. The region need not be bounded.", "body"))
    f.append(P("No justification is expected.", "mark"))

    f.append(P("(b) [5] How do you see that an LP is unbounded, inside simplex?", "h3"))
    f.append(P("<b>Solution.</b> You have chosen an entering variable (for a maximisation, a column with a negative objective-row coefficient). Every entry in that column is &le; 0, so the ratio test has no eligible row. Increasing that variable improves the objective and never hits another constraint.", "sol"))
    f.append(P("One or two sentences. Naming the ratio test is the whole answer.", "mark"))

    f.append(P("(c) [5] LP relaxation and the ILP. Select all that apply.", "h3"))
    f.append(P("<b>Solution: (a), (c) and (d). Not (b).</b>", "sol"))
    f.append(P("Same four statements as Spring 2022/23 Question 1(j). An integer relaxation optimum solves the ILP. LP feasible does not imply ILP feasible. ILP feasible does imply LP feasible. The ILP can be infeasible while the LP is unbounded: maximise x1 subject to x1 - 2x2 = 1/2, x &ge; 0.", "body"))

    f.append(P("(d) [5] Which property makes convex problems easier?", "h3"))
    f.append(P("<b>Solution.</b> Every local minimum is a global minimum. A method that only walks downhill cannot be trapped by a worse basin. (Equivalently: the objective is convex and the feasible set is convex.)", "sol"))
    f.append(P("One sentence. Do not derive a convergence rate.", "mark"))

    f.append(P("(e) [5] Which rounding is a 2-approximation for vertex cover?", "h3"))
    f.append(P("<b>Solution: (c). Select every vertex with x*<sub>v</sub> &ge; 1/2.</b>", "sol"))
    f.append(P("No justification is expected for the tick-box. The reason, if you want it for revision: each edge has x*<sub>u</sub> + x*<sub>v</sub> &ge; 1, so some endpoint is at least 1/2 and the cover is feasible. Paying 1 where the LP paid at least 1/2 at most doubles the LP cost, and the LP cost is a lower bound on the integer optimum.", "body"))

    f.append(P("(f) [5] Primary advantage of Newton. Select one.", "h3"))
    f.append(P("<b>Solution: (b).</b>", "sol"))
    f.append(P("Newton fits a local quadratic, so the step uses curvature and converges quickly once it is close to a minimum. (a) and (c) are the wrong way round: Newton uses more memory and it needs derivatives. (d) is the failure mode, not an advantage. A second derivative near zero makes the step enormous.", "body"))
    f.append(P("No justification is expected.", "mark"))

    f.append(P("Question 2 (35 marks)", "h2"))
    f.append(P("(a) [20] Study hours. 4 points and 3 caffeine units per exam-prep hour. 3 points and 1 caffeine unit per project hour. At most 40 hours and 90 caffeine units. At least 8 project hours. Formulate, then phase 1 only.", "h3"))
    f.append(P("<b>Solution. Formulation (about 6 marks).</b>", "sol"))
    f.append(P("Let x1 be the hours of exam preparation and x2 the hours of project writing.", "body"))
    f.append(P("Maximise 4x1 + 3x2.", "body"))
    f.append(P("Time: x1 + x2 &le; 40. Caffeine: 3x1 + x2 &le; 90. Minimum project time: x2 &ge; 8. Both variables &ge; 0.", "body"))
    f.append(P("<b>Phase 1 (about 14 marks).</b> The origin is infeasible because of x2 &ge; 8. Equations, with slacks s1, s2 &ge; 0, surplus s3 &ge; 0 and one artificial a &ge; 0:", "body"))
    f.append(Preformatted(
        "x1 + x2 + s1         = 40\n"
        "3x1 + x2 + s2        = 90\n"
        "     x2       - s3 + a = 8",
        mono))
    f.append(P("Maximise w = -a. After pricing a out:", "body"))
    f.append(Preformatted(
        "basis   x1   x2   s1   s2   s3    a    RHS\n"
        "s1       1    1    1    0    0    0     40\n"
        "s2       3    1    0    1    0    0     90\n"
        "a        0    1    0    0   -1    1      8\n"
        "w        0   -1    0    0    1    0     -8",
        mono))
    f.append(P("Enter x2. Ratios: 40/1, 90/1 and 8/1. The smallest is 8, so a leaves.", "body"))
    f.append(Preformatted(
        "basis   x1   x2   s1   s2   s3    a    RHS\n"
        "s1       1    0    1    0    1   -1     32\n"
        "s2       3    0    0    1    1   -1     82\n"
        "x2       0    1    0    0   -1    1      8\n"
        "w        0    0    0    0    0    1      0",
        mono))
    f.append(P("w = 0, so the original LP is feasible. A feasible solution is x1 = 0, x2 = 8: no exam-prep hours, and 8 project hours. Slacks: 32 hours and 82 caffeine units left. The question says not to continue. Phase 2 would maximise 4x1 + 3x2 from this basis.", "body"))
    f.append(P("The usual lost marks are a missing x2 &ge; 8, or running phase 2 when the question stopped you, or a ratio that lets a negative pivot win. Row operations that follow a stated pivot still earn method marks.", "mark"))

    f.append(P("(b) [15] Dying ReLU. z = w<sup>T</sup>x + b &lt; 0 on every sample in the batch.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("1. The ReLU derivative is 0 for z &lt; 0. By the chain rule the gradient of the loss through this neuron is zero: dL/dw = 0 and dL/db = 0. (About 5 marks. The expressions are the answer.)", "body"))
    f.append(P("2. Gradient descent adds a multiple of the gradient, so it adds the zero vector and w and b stay put. ADAM's first and second moments are averages of the gradient and of its square. A stream of exact zeros leaves those moments at zero (or decays them to zero), so the ADAM step is zero as well. The pre-activation stays negative. That is the dying ReLU. (About 6 marks.)", "body"))
    f.append(P("3. Leaky ReLU uses &alpha;z on the negative side, with a small &alpha; &gt; 0 such as 0.01. The derivative there is &alpha;, not 0, so a later batch still produces a nonzero gradient and the weights can move. (About 4 marks. Any variant with a nonzero negative slope is acceptable.)", "body"))

    f.append(P("Question 3 (35 marks)", "h2"))
    f.append(P("(a) [15] Assign four patients to four rooms. Exactly one room per patient, exactly one patient per room. Maximise throughput. The matrix is P1: 10, 12, 8, 11. P2: 9, 10, 11, 9. P3: 14, 13, 10, 12. P4: 11, 9, 12, 10.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Let x<sub>ij</sub> be 1 if patient i is assigned to room j, and 0 otherwise, for i, j in {1, 2, 3, 4}. (About 4 marks.)", "body"))
    f.append(P("Maximise 10x11 + 12x12 + 8x13 + 11x14 + 9x21 + 10x22 + 11x23 + 9x24 + 14x31 + 13x32 + 10x33 + 12x34 + 11x41 + 9x42 + 12x43 + 10x44. (About 3 marks.)", "body"))
    f.append(P("Each patient once: for each i, x<sub>i1</sub> + x<sub>i2</sub> + x<sub>i3</sub> + x<sub>i4</sub> = 1. Each room once: for each j, x<sub>1j</sub> + x<sub>2j</sub> + x<sub>3j</sub> + x<sub>4j</sub> = 1. Domain x<sub>ij</sub> in {0, 1}. (About 8 marks. Using &le; instead of = drops the 'exactly one' requirement and should not get the full constraint marks.)", "mark"))

    f.append(P("(b) [10] What mutation does, besides 'adding diversity'. What fails if the rate is zero?", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Crossover only recombines alleles that some individual already carries. Mutation can introduce a value that is missing from the whole population, so the search is not confined to the subspace of the initial random draw.", "body"))
    f.append(P("If the rate is zero and the global optimum needs a bit that nobody has, no child can ever have it. The population can converge to a local optimum and stay there. That is premature convergence, and it is permanent.", "body"))

    f.append(P("(c) [10] Choosing the annealing schedule: initial temperature, temperature length, cooling ratio, final temperature.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Initial temperature should be high enough that worse neighbours are usually accepted, so the search explores instead of freezing at the start.", "body"))
    f.append(P("Temperature length is the number of trials at one temperature. It has to be long enough for that temperature to actually search. Too short, and the cooling schedule is only a picture.", "body"))
    f.append(P("The cooling ratio multiplies the temperature. A ratio close to 1 cools slowly and usually reaches better solutions. A small ratio is faster and more likely to freeze in a poor basin.", "body"))
    f.append(P("The final temperature should be low enough that uphill moves are almost never accepted, so the run ends by settling rather than by still jumping.", "body"))
    f.append(P("About two or three sentences per knob is more than this part wants. One sentence each, tied to explore versus settle, is the shape of a 10-mark answer.", "mark"))

    f.append(P("Question 4 (35 marks)", "h2"))
    f.append(P("(a) [15] Dual of: maximise 6x1 + 4x2, subject to 2x1 + 4x2 &ge; 12, x1 + x2 = 7, x1 &le; 4, x2 &le; 5, x &ge; 0.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Minimise 12y1 + 7y2 + 4y3 + 5y4.", "body"))
    f.append(Preformatted(
        "2y1 + y2 + y3      >= 6\n"
        "4y1 + y2      + y4 >= 4",
        mono))
    f.append(P("y1 &le; 0, because a &ge; constraint in a maximisation is the non-standard direction. y2 is free, because the second primal row is an equality. y3 &ge; 0 and y4 &ge; 0, because the last two rows are &le;.", "body"))
    f.append(P("The two dual constraints are &ge; because both primal variables are &ge; 0 and the dual is a minimisation. Objective about 3 marks, constraints about 6, signs about 6, matching the split on the 2025/26 dual.", "mark"))

    f.append(P("(b) [10] Constraint programming against integer linear programming.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("An ILP only allows linear inequalities and a linear objective. The solver branches on fractional variables and uses the LP relaxation as a bound, so it can prove optimality when the bound meets an integer solution.", "body"))
    f.append(P("Constraint programming allows constraints that are not linear, such as all-different. It searches by propagating domains: fixing a variable deletes values from other variables before you branch. It is aimed at feasibility. A proof of optimality needs an objective bound added on top. It does not build a linear relaxation.", "body"))

    f.append(P("(c) [10] What is randomised rounding, and how is it used?", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Solve the LP relaxation. Read each fractional variable as a probability, and sample an integer solution by including each set or vertex independently with that probability.", "body"))
    f.append(P("In expectation the cost matches the LP cost, up to the factor you used to boost the probabilities. The LP cost is a bound on the integer optimum (a lower bound for a minimisation). The obstacle is feasibility: one sample can miss an element. For set cover, an element is missed with probability up to about 1/e if you use the raw fractions. Multiplying the probabilities by log n, or repeating log n rounds and taking the union, makes a miss unlikely, and multiplies the expected cost by that same log n. That is a log n approximation.", "body"))
    f.append(P("About 4 marks for the definition, 6 for feasibility versus the ratio, which is the split used on the 2025/26 set-cover part.", "mark"))
    build("comp47790_24_solutions.pdf",
          "COMP47790 Optimisation. Solutions for the paper in comp47790_24.pdf.",
          "The cover of that file is the Autumn 2025/26 exam. One hour. Question 1 is 30 marks. Questions 2, 3 and 4 are 35 marks each. Calculator only.",
          f)


def paper_25():
    """comp47790_25.pdf is the Spring 2024/25 paper."""
    f = []
    f.append(P("Question 1 (30 marks)", "h2"))

    f.append(P("(a) [5] Which is not a linear constraint?", "h3"))
    f.append(P("<b>Solution: (d) 7x + 3xz &le; 15.</b>", "sol"))
    f.append(P("The product xz is quadratic. The other three are sums of variables with constant coefficients. No justification is expected.", "body"))

    f.append(P("(b) [5] Maximisation primal, constraint i is an equality. What is y<sub>i</sub> in the minimisation dual?", "h3"))
    f.append(P("<b>Solution: (c) unrestricted in sign.</b>", "sol"))
    f.append(P("An equality does not give the multiplier a sign. The same rule is used in both directions. No justification is expected.", "body"))

    f.append(P("(c) [5] Maximise 3x1 + 4x2 subject to x1 + 2x2 &le; 4, 2x1 + x2 &le; 6, x1 + x2 &ge; 5, variables &ge; 0. The cover also writes x3 &ge; 0. x3 does not appear, so it does not change the feasible region.", "h3"))
    f.append(P("<b>Solution: (a) infeasible.</b>", "sol"))
    f.append(P("From x1 + x2 &ge; 5 and x2 &ge; 0, x1 + 2x2 = (x1 + x2) + x2 &ge; 5, which contradicts x1 + 2x2 &le; 4. Do not start a tableau.", "body"))

    f.append(P("(d) [5] Binary x and y.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("(i) Exactly one: x + y = 1.", "body"))
    f.append(P("(ii) If x is not selected then y is not selected: y &le; x. Equivalently, y implies x.", "body"))
    f.append(P("(iii) If x is selected then y is selected: x &le; y.", "body"))
    f.append(P("(iv) At most one: x + y &le; 1.", "body"))
    f.append(P("(ii) and (iii) are converses. Swapping them is the usual error. Check the four binary pairs: (ii) must allow (0, 0), (1, 0) and (1, 1), and forbid (0, 1).", "mark"))

    f.append(P("(e) [5] An objective coefficient moves, but stays inside its sensitivity range. What is unchanged?", "h3"))
    f.append(P("<b>Solution: (a) and (b). Not (c).</b>", "sol"))
    f.append(P("The basis stays optimal, so its composition is unchanged. The basic values are B<sup>-1</sup>b and do not depend on the objective, so they are unchanged. The objective value is the new cost vector times that same point, so it changes.", "body"))
    f.append(P("This is the opposite of a right-hand side change, where the values and the objective both move and only the basis stays. Read the question before using the other year's answer.", "mark"))

    f.append(P("(f) [5] Primary advantage of Newton.", "h3"))
    f.append(P("<b>Solution: (b).</b> Same item as the Autumn paper. Curvature, and fast convergence near a minimum. Not memory, not 'no derivatives', and not stability when the second derivative is near zero.", "sol"))

    f.append(P("Question 2 (35 marks)", "h2"))
    f.append(P("(a) [25] Two foods. Per unit, food 1 has 4 carbohydrate, 1 fat, 3 vitamin A. Food 2 has 2 carbohydrate, 1 fat, 2 vitamin A. At most 5 carbohydrate and 2 fat. Maximise vitamin A. Formulate and solve by simplex.", "h3"))
    f.append(P("<b>Solution. Formulation (about 6 marks).</b>", "sol"))
    f.append(P("Let x1 be the amount of food 1 and x2 the amount of food 2.", "body"))
    f.append(P("Maximise 3x1 + 2x2.", "body"))
    f.append(P("Carbohydrate: 4x1 + 2x2 &le; 5. Fat: x1 + x2 &le; 2. x1, x2 &ge; 0.", "body"))
    f.append(P("<b>Simplex.</b> Both right-hand sides are positive and both rows are &le;, so slacks give a feasible basis. No phase 1.", "body"))
    f.append(Preformatted(
        "basis   x1   x2   s1   s2    RHS\n"
        "s1       4    2    1    0      5\n"
        "s2       1    1    0    1      2\n"
        "z       -3   -2    0    0      0",
        mono))
    f.append(P("Enter x1 (most negative, -3). Ratios 5/4 and 2/1. Pivot on s1.", "body"))
    f.append(Preformatted(
        "basis   x1    x2    s1   s2    RHS\n"
        "x1       1   1/2   1/4    0    5/4\n"
        "s2       0   1/2  -1/4    1    3/4\n"
        "z        0  -1/2   3/4    0   15/4",
        mono))
    f.append(P("Enter x2. Ratios (5/4)/(1/2) = 5/2 and (3/4)/(1/2) = 3/2. Pivot on s2.", "body"))
    f.append(Preformatted(
        "basis   x1   x2    s1   s2    RHS\n"
        "x1       1    0   1/2   -1    1/2\n"
        "x2       0    1  -1/2    2    3/2\n"
        "z        0    0   1/2    1    9/2",
        mono))
    f.append(P("The objective row is non-negative, so this is optimal. Use 1/2 a unit of food 1 and 3/2 units of food 2. Vitamin A is 9/2. Both fat and carbohydrate are tight. Check: carbohydrate 4(1/2) + 2(3/2) = 5, fat 1/2 + 3/2 = 2, vitamin 3(1/2) + 2(3/2) = 9/2.", "body"))
    f.append(P("Mark split in the 2025/26 style: formulation 6, initial tableau 3, first pivot 6, second pivot 6, reading the mix and the vitamin total 4. A wrong pivot still earns the arithmetic that follows from the pivot you wrote down.", "mark"))

    f.append(P("(b) [10] Two-point crossover, and why it is a bad fit for a TSP tour.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Pick two cut positions. The child takes the middle segment from one parent and the head and tail from the other. The second child swaps those roles.", "body"))
    f.append(P("A TSP chromosome is a permutation of the cities. The donated middle segment can repeat a city that is already in the head or the tail, and it can omit another city. The child is then not a tour, so the operator does not stay inside the feasible set. A permutation-preserving crossover (order crossover, for example) is the replacement.", "body"))

    f.append(P("Question 3 (35 marks)", "h2"))
    f.append(P("(a) [20] Largest team. An edge means those two people will not work together. The figure is an incompatibility graph on employees 1 to 10.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Let x<sub>i</sub> be 1 if employee i is on the team and 0 otherwise, for i = 1, ..., 10. (About 5 marks. Say that 1 means selected.)", "body"))
    f.append(P("Maximise x1 + x2 + ... + x10. The objective is the size of the team. (About 4 marks.)", "body"))
    f.append(P("For every edge {i, j} in the figure, x<sub>i</sub> + x<sub>j</sub> &le; 1. The caption fixes the edges at employee 2: 2 is incompatible with 1, 3, 5, 7, 8 and 10. The rest of the figure adds, among others, {1, 5}, {1, 7}, {6, 7}, {6, 9}, {3, 9}, {4, 9} and {4, 8}. One inequality per edge is the whole constraint set. (About 9 marks. Missing the 'for every edge' pattern, and only writing the six edges at vertex 2, is a partial answer.)", "body"))
    f.append(P("Domain x<sub>i</sub> in {0, 1}. (About 2 marks.)", "body"))
    f.append(P("You do not need to solve the ILP. This is a maximum independent set. Do not write x<sub>i</sub> + x<sub>j</sub> &ge; 1: that would be a vertex cover, which forces at least one of the pair in, and the question wants neither of an incompatible pair.", "mark"))

    f.append(P("(b) [15] ADAM in your own words: momentum, and a learning rate per parameter.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Momentum. ADAM keeps a decaying average of recent gradients. If the gradient keeps pointing the same way, the average grows and the step gets longer, which is how a flat stretch still gets crossed. If the gradient flips sign every iteration, the average shrinks and the zigzag is damped. Plain gradient descent has no memory of the previous step, so it cannot do either of those.", "body"))
    f.append(P("A rate per parameter. ADAM also keeps a decaying average of the squared gradient of each coordinate. The step for that coordinate is divided by the square root of this average. A coordinate with large recent gradients gets a shorter step. A coordinate with small recent gradients gets a longer one. Gradient descent uses the same learning rate for every coordinate, which is a poor compromise when the curvature differs a lot between them. The decaying average, rather than a running sum, is what stops the step from collapsing the way Adagrad's step collapses.", "body"))
    f.append(P("About 7 marks for the velocity idea with one concrete consequence, and 8 for the per-coordinate scaling. A formula is optional. Two tight paragraphs match the briefing better than a derivation.", "mark"))

    f.append(P("Question 4 (35 marks)", "h2"))
    f.append(P("(a) [20] Dual of: maximise x1 + 2x2 + 3x3 subject to 3x1 + 5x2 + 4x3 = 7, 6x1 + x2 + 2x3 &le; 5, 4x1 - 3x2 - x3 &ge; 10, all x<sub>i</sub> &ge; 0.", "h3"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Minimise 7y1 + 5y2 + 10y3.", "body"))
    f.append(Preformatted(
        "3y1 + 6y2 + 4y3  >= 1\n"
        "5y1 +  y2 - 3y3  >= 2\n"
        "4y1 + 2y2 -  y3  >= 3",
        mono))
    f.append(P("y1 is free (equality). y2 &ge; 0 (a &le; row in a maximisation). y3 &le; 0 (a &ge; row in a maximisation).", "body"))
    f.append(P("All three dual constraints are &ge; because every primal variable is &ge; 0 and the dual is a minimisation. Objective about 4, the three constraints about 9, the three signs about 7.", "mark"))

    f.append(P("(b) [15] An approximation algorithm for facility location, from the given ILP, using the LP relaxation.", "h3"))
    f.append(P("The ILP opens facilities with y<sub>f</sub> in {0, 1} at cost c<sub>f</sub>, and assigns each client j to exactly one facility with x<sub>fj</sub>, paying d<sub>fj</sub>, and only to an open facility (x<sub>fj</sub> &le; y<sub>f</sub>).", "body"))
    f.append(P("<b>Solution.</b>", "sol"))
    f.append(P("Relax y<sub>f</sub> and x<sub>fj</sub> to [0, 1] and solve the LP. Call the result (x*, y*). Its cost is a lower bound on the integer optimum, because every integer solution is feasible for the relaxation and this is a minimisation.", "body"))
    f.append(P("Round by the set-cover rule. Open facility f independently with probability min(1, y*<sub>f</sub> log |C|), where |C| is the number of clients. Assign each client to the cheapest open facility among those with x*<sub>fj</sub> &gt; 0. If some client has no such open facility, repeat the random trial.", "body"))
    f.append(P("Feasibility. For client j, the LP says the sum of x*<sub>fj</sub> over f is 1, and x*<sub>fj</sub> &le; y*<sub>f</sub>. Using the raw probabilities y*<sub>f</sub>, the chance that every facility in the client's support stays closed is bounded by about 1/e, the same estimate as an uncovered set-cover element. Multiplying by log |C| drives that chance down, so a valid assignment is produced with high probability.", "body"))
    f.append(P("Ratio. Every opening probability was scaled by log |C|, so the expected opening cost is at most log |C| times the LP opening cost. Assigning inside the support keeps the connection cost on the order of the LP connection cost. Dividing by a lower bound on the optimum gives an O(log |C|) approximation in expectation.", "body"))
    f.append(P("A deterministic threshold on y*<sub>f</sub>, followed by assigning each client to the nearest open facility and a short argument that the cost is within a constant or a log factor of the LP, is an acceptable alternative if the feasibility and the ratio are both there. About 6 marks for a precise rounding, 5 for why clients get connected, 4 for why the cost is bounded by a factor times OPT.", "mark"))
    build("comp47790_25_solutions.pdf",
          "COMP47790 Optimisation. Solutions for the paper in comp47790_25.pdf.",
          "The cover of that file is the Spring 2024/25 exam. One hour. Question 1 is 30 marks. Questions 2, 3 and 4 are 35 marks each. Calculator, and one A4 sheet of notes.",
          f)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    paper_23()
    paper_24()
    paper_25()
