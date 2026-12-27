# Giving a classifier a new word

How would a model recognise a concrete fault if that fault had never appeared in its training labels? My research project explored a way to turn a fixed list of categories into a set of descriptions.

## Use two encoders

An image encoder produces a vector for the surface photograph. A text encoder does the same for each candidate description. Training brings related pairs closer together in a common space.

At prediction time I compare the image vector with each text vector using cosine similarity. A new candidate needs a text representation before it can join the comparison.

## Ask what changed

One useful experiment is to keep the photograph fixed and vary the wording. Compare “a crack” with “a narrow crack running across a concrete wall”. The longer description supplies context but can also introduce details the image never contained.

The nearest description is simply the best available match. Even a photo of a clean wall will have a nearest neighbour in a list full of defects. That makes the choice of candidate labels part of the experiment.
