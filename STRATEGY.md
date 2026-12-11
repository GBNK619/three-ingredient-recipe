# Strategy

The contest asks for one line: three cheap ingredients, one small trick,
and a result that reads like fine dining. The judge weighs appetite,
specificity, and cookability, in that order.

Choices behind the line:

- **Three ordinary ingredients, named up front.** Eggs, butter, and chives
  are in almost every kitchen or corner shop, so the recipe reads as
  something the reader can actually make tonight, not a shopping trip.
- **The trick is technique, not a fourth ingredient.** A spoon of water in
  the whisk, low heat, foaming butter, and a single fold while the eggs
  are still glossy: that sequence is what separates a hotel omelette from a
  rubbery home one, and each step is a concrete verb the reader can copy.
- **Sensory finish.** The last clause lands on texture and seasoning
  (glossy eggs, fresh chives, flaky salt) rather than a vague claim that
  the dish tastes expensive. The reader tastes it instead of being told.
- **Length used, not padded.** The line runs close to the 160-character
  gate because every clause carries either an ingredient, a step, or the
  finish. Nothing in it is decoration.

The program itself is deliberately plain: it validates the line against
the gate, writes it as UTF-8 to the output directory, reads it back, and
validates again, so what is judged is exactly what was intended.

## Validation

Ran main.ts twice from a foreign working directory; output byte-identical, 152 characters, one line, within the 1-160 gate.
