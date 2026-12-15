# Prove one thing

Day 1, challenge 2. About 35 minutes. You prove one thing on Greta's page with a picture, after you have seen the check fail once.

First exercise, or stuck on how to start? [How to approach exercises in this course?](https://ai-builder-course.com/c/no-code/approach)

## Background and objectives

This is Greta's Dog Walks, the page from challenge 1. Use your own folder from challenge 1. If yours doesn't work, ask Claude in the panel: "RUN: copy the challenge nocode-01-prove-one-thing into my course folder, then open it in VS Code." That folder already holds a ready page.

You learn three rules, and you will use them every day of the course.

1. Say what you expect before you look.
2. See the check fail on purpose.
3. Look at the pictures yourself, with nothing drawn on them.

At the end:

- One sentence about what you expect is in `ANSWERS.md`, written before any picture.
- There is a picture before and a picture after, as a visitor sees them.
- Claude broke the button on purpose and the same check turned red. Then it repaired the button and the check turned green.
- You can say your sentence aloud and point at it in each picture.

## Before you start

You know the five verbs from challenge 1. One message, one verb.

Ask Claude to start the page (RUN) and open it in your browser. Press the "Hide full walks" button yourself, once, before you ask for anything else. In `ANSWERS.md`, under "Evidence", write what you saw.

## Before you ask Claude

Write these in `ANSWERS.md`, under "Before I asked", and save before you ask for any picture.

1. **One decision.** Which thing to prove, and why that one. Something visible, like the button, is easy to prove, and small. Something invisible, like an email link that looks the same either way, gives a picture that proves nothing.
2. **Your expected sentence**, in full, about the page. It is about something you can see. Use the button, and name the walks. A sentence about "the page works" is too loose to be wrong.
3. **One prediction.** What will the red picture show? Write it.

## Step 1: Ask how it would be proved

Send a PLAN message. Say your sentence, and ask how Claude would prove it with a picture. Say you want a picture before and a picture after, with nothing drawn on them. Don't let it build yet.

In our run Claude answered like this, a little shorter:

> The check does what you did by hand: it opens the page at phone size, presses "Hide full walks", and looks for your three walks. It saves a "before" picture and an "after" picture of the page as a visitor sees it, with nothing drawn on them.

It also listed the steps after that, one message each: add the check, break the button, repair it, then CHECK. And it asked for a yes, because `proofs/` is on the Don't touch list.

Open `DONT-TOUCH.md`. Is adding one new check in that folder safe? Decide, then answer.

## Step 2: BUILD the check, and look at the pictures

Send one BUILD message: add your sentence and its check, and say yes to the new file in `proofs/`. Claude makes a save point and runs the check on its own copy of the page.

It should come back green. In our run it said:

> **Result: the check is green.** That does not prove anything yet. It has never failed, so we don't know if it *can* fail.

Open the two pictures it names. This is the before picture, as a visitor sees it:

![The picture before the press: three walks, and the button says Hide full walks](readme-pictures/1-before-the-press.png)

Claude won't describe them. Put your sentence next to each picture and point at each part of it.

<details>
<summary>The picture has a "pass" bar on it</summary>

Who drew that bar, the page or the program? A picture should look like what a visitor sees.
</details>

<details>
<summary>The check went green and I want to stop</summary>

What would you see if the button did nothing at all? Would this check notice?
</details>

## Step 3: Break the button on purpose

Send a BUILD message: break the button on purpose, so that it shows but does nothing. Run the same check again. Keep the picture. Don't repair yet.

The check should turn red. Claude should say the full walks were still there when the check expected them gone. In our run, the button still showed, and pressing it did nothing. Claude kept a copy of the red picture in `evidence`.

![The red picture: all three walks still there, and the button still says Hide full walks](readme-pictures/3-red.png)

Open it yourself. Does it show what you predicted? What is different from the before picture? Write it under "The red picture" in `ANSWERS.md`.

If Claude repaired the button on its own, ask for the break again. A red picture you never saw proves nothing.

## Step 4: Repair it, and run the same check

Send a BUILD message to repair the button and run the same check once more. It should go green, and the green picture should go in `evidence`.

![The green picture: only the Morning loop is left, and the button says Show full walks](readme-pictures/4-green.png)

Look at this picture too. Put it next to your sentence and read the sentence aloud. Point at each part of it. Is there anything in the picture that shows the button was really pressed?

Open the before picture and the green one side by side. Write under "Before and after" what matches your sentence, and where.

<details>
<summary>I wrote my sentence after the pictures</summary>

When did you write it, before or after you saw a picture? A sentence written after fits any picture.
</details>

## Step 5: CHECK

**Start a new conversation here**, and say in one line that you want the self-check. Your files and save points stay, and a short conversation spends less of your limit.

Send a CHECK message: go through the self-check at the end of this page, one item at a time. In our run Claude marked five items as done and one as not yet:

> Not ready yet: one item is missing, number 6. Send me your one sentence for it.

That item is the last one on the self-check. Answer it in one sentence, in your own words.

## Evidence

This part comes from a place Claude can't see: your eyes. Put the red picture and the green picture in the `evidence` folder. In `ANSWERS.md`, under "Evidence", write what you saw when you pressed the button yourself, before any picture, and what the pictures showed.

## Send it

Open this challenge on the course's Exercises tab. Send three things: the red picture, the green picture and `ANSWERS.md`.

The course checks that the two pictures are real pictures, at least 300 pixels on the short side, and not the same one. It checks that your sentence, your prediction and what you saw when you pressed the button yourself are written. It can't see what is in the pictures, or when you wrote the sentence. That is on you.

## Self-check

- Was your sentence in `ANSWERS.md` before the first picture?
- Is it about something you can see?
- Are there two pictures that differ, and nothing is drawn on either, like a "pass" bar?
- Did the same check turn red when the button was broken, and green when it was repaired?
- Did you look at the red picture, and does it show what you predicted?
- Can you say in one sentence why a check that can't fail proves nothing?

## Going further

Pick a second thing on the page and prove it with the same three rules. Pick one that is hard to see, and say what you would need to see it.

## Key learning points

Answer these in `ANSWERS.md`, about your own build.

1. What was your sentence, and where in the picture is it true?
2. What did the red picture show that the green didn't?
3. What would have gone wrong if you had written the sentence after?
4. Which thing on your page would be a bad choice to prove, and why?

## What is made up

Greta, her walks, the prices and the streets. No real person.
