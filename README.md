# Prove one thing

Day 1, challenge 2. About 35 minutes. You prove one thing on Greta's page with a picture, after you have seen the check fail once.

First exercise, or stuck on how to start? [How to approach exercises in this course?](https://ai-builder-course.com/c/no-code/approach)

## Background and objectives

This is Greta's Dog Walks again, a ready page made by someone else. It has a "Hide full walks" button too.

You learn three rules, and you will use them every day of the course.

1. Say what you expect before you look.
2. See the check fail on purpose.
3. Look at the pictures yourself, with nothing drawn on them.

## Before you start

You know the five verbs from challenge 1. One message, one verb.

Send: "RUN: copy the challenge nocode-01-prove-one-thing into my course folder, then open it in VS Code." Work in the window that shows this folder's name, and open Claude there. The folder holds the page and the `ANSWERS.md` you will send.

Then ask Claude to start the page (RUN) and open it in your browser. This is a new folder, so the building blocks from challenge 1 download again: say yes to that box, and give it a few minutes. Read the page, and **don't press the button yet**.

## Before you ask Claude

Write these in `ANSWERS.md`, under "Before I asked", and save.

1. **One decision.** Which thing to prove, and why that one. The button is easy to see, and small. An email link looks the same whether it works or not, so a picture of it proves nothing. The steps below use the button.
2. **Your expected sentence**, in full: what will a visitor see after pressing it? Say what goes and what stays, by name. "The page works" is too loose to be wrong.
3. **One prediction.** In step 3 Claude breaks the button: it's still there, and it does nothing. The check presses it and takes a picture, the red one. Which walks will be in that picture, and what will the button say?

Now press the button yourself, once. In `ANSWERS.md`, under "Evidence", write what you saw. If your sentence was wrong, write the right one under it, and keep the first.

## Step 1: Ask how it would be proved

Send a PLAN message. Say your sentence, and ask how Claude would prove it with a picture. Say you want a picture before and a picture after, with nothing drawn on them. Don't let it build yet.

Claude describes a check that does what you did by hand: it opens the page, presses the button and looks. It asks for your yes, because the check goes in `proofs/`.

Open `DONT-TOUCH.md`. Is adding one new check in that folder safe? Decide, then answer.

## Step 2: BUILD the check, and look at the pictures

Send one BUILD message: add your sentence and its check, and say yes to the new file in `proofs/`. Claude makes a save point and runs the check. A command was refused? Nothing broke. Ask Claude what it wanted to do, in plain words, then say yes or no.

It should come back green. In our run Claude said:

> **Result: the check is green.** That does not prove anything yet. It has never failed, so we don't know if it *can* fail.

Open the two pictures it names. This is our before picture:

![Our picture before the press](readme-pictures/1-before-the-press.png)

Put your sentence next to each picture and point at each part of it.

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

The check should turn red. Ask Claude to put a copy of its picture in `evidence`.

Open it yourself. Does it show what you predicted? What is different from the before picture, if anything? Write it on the line "The red picture" in `ANSWERS.md`.

<details>
<summary>Our red picture, after you've looked at yours</summary>

![Our red picture: all three walks still there, and the button still says Hide full walks](readme-pictures/3-red.png)

It looks the same as the before picture. From the picture alone, you can't tell a broken button from one nobody pressed. The check knows, because it pressed.
</details>

If Claude repaired the button on its own, ask for the break again. A red picture you never saw proves nothing.

## Step 4: Repair it, and run the same check

Send a BUILD message to repair the button and run the same check once more. It should go green. Ask for a copy of this picture in `evidence` too, and for a save point: the last one may hold the broken button.

Put the picture next to your sentence and read the sentence aloud. Point at each part of it. Is there anything in the picture that shows the button was really pressed?

Open the before picture and the green one side by side. On the line "Before and after" write what matches your sentence, and where.

<details>
<summary>Our green picture, after you've looked at yours</summary>

![Our green picture: only the Morning loop is left, and the button says Show full walks](readme-pictures/4-green.png)
</details>

<details>
<summary>I wrote my sentence after the pictures</summary>

When did you write it, before or after you saw a picture? A sentence written after fits any picture.
</details>

## Step 5: CHECK

**Start a new conversation here**, and say in one line that you want the self-check. Your files and save points stay, and a short conversation spends less of your limit.

Send a CHECK message: go through the self-check at the end of this page, one item at a time. The last item is a sentence only you can write.

## Evidence

You need the red picture and the green picture in the `evidence` folder, and the lines under "Evidence" in `ANSWERS.md` filled in.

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

1. What would have gone wrong if you had written the sentence after?
2. Which thing on your page would be a bad choice to prove, and why?

## What is made up

Greta, her walks, the prices and the streets. No real person.
