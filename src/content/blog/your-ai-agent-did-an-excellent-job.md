---
title: "Your AI agent did an excellent job, unfortunately"
description: "The product was out of stock, so it ordered another one and didn’t bother anyone. A harness is the program that keeps an AI agent in check and spares you this kind of initiative."
pubDate: 2026-12-16
draft: false
lang: en
translation: votre-agent-ia-a-tres-bien-travaille
---

AI agents can now book a train or fill a shopping basket while you drink your coffee. The demo is usually impressive.

Things get complicated when you move on to automation, for instance with a test that checks every day that a website still works. You describe a journey to the agent in plain English, such as buying a specific product, and it goes through it once on the real site. Its actions are recorded, then replayed for months without any AI involved. A mistake made on day one will therefore be repeated with great consistency.

Suppose the product happens to be out of stock that day. This is useful information, and more or less the only thing the test was expected to tell you. The agent, which would hate to disappoint anyone, picks a similar item and completes the order without incident. The test goes green. The product is still out of stock, but nobody has any reason to notice any more.

Choosing buttons holds a few surprises of its own. To click, the agent has to point to an element on the page, and "the third button from the top" works perfectly until someone adds a fourth one above it. When it cannot find a valid locator, it may also make one up. The result is very well written and matches nothing at all.

You could wait for the next model to be better, and it probably will be. But a language model on its own only produces text. To open a page or click a button, it needs a program that gives it tools and carries out its requests. That same program also decides when it should stop. It is called the harness, because it holds the agent back as much as it lets it move forward. The model and its harness together make what we call an agent.

Consumer assistants have one too. Since it has to suit someone planning a holiday as well as someone reviewing a contract, it remains fairly accommodating. A specialised harness only supervises one task, and can therefore afford to be considerably fussier.

It is tempting to settle the matter by writing "never invent a locator" in the model's instructions. This is a good idea, and the model will comply most of the time. The trouble is that a single exception is enough to ruin a test for months. The harness, on the other hand, can check. It keeps a list of the buttons actually present on the page and, if the agent tries to click one that isn't on it, it refuses. The agent is free to disagree, but it will have to pick one that exists.

That leaves the division of labour. The harness can easily check that a locator matches only one button. The model is better placed to guess that a price will change, whereas an "Add to basket" button will probably keep its name. It also needs an official way to deliver bad news, otherwise it will arrange for the news to be good. A maximum budget completes the picture, since a lost agent can go round in circles with admirable patience, and every lap is billed.

What you gain is more reliable tests and a bill with a known ceiling. The checks also stay in place the day you switch models.

In return, a harness is a piece of software that has to be maintained and will have bugs of its own. If it is too strict, it will block perfectly legitimate actions, and only benchmarks can help you find the right setting. Finally, the agent will be good for nothing but this one task, which was, after all, the point.

Even the best harness cannot guarantee that the request was properly understood, because a button that exists is not always the right one. You therefore need to keep a human in the loop. The agent proposes a test, and someone reviews it before it goes live. The harness can also have the agent stop along the way and ask them a question, for instance when the product is out of stock.

Do you need to build a harness every time? For a one-off task whose result is reviewed straight away, a general-purpose assistant is more than enough. The investment makes sense when the task comes up often and its result has to last a long time without supervision. A failing test usually ends up attracting attention. A green test that buys the wrong thing can carry on for years, and everyone will be delighted never to have run out of stock.
