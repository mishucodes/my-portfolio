## Introduction:

I've recently started reading *AI Engineering* by Chip Huyen. Its first edition came out on 4 December 2024, and I'm reading it two years later, in December 2026. That's an interesting position to be in: I get to read what the author expected from AI, and then look around and see what actually happened.

Before I opened it, I had a few questions I couldn't answer well, and a few ideas I wasn't very sure about:

- AI's arrival always felt very sudden to me. It was just a tweet by Sam Altman in November 2022, at 1:08 AM in India. For me, that was humanity passing the Turing Test overnight. Books like *Automate This* helped a little with the history, but it all still felt nebulous, in a very uncomfortable way.
- "What exactly does an AI engineer do, and how is it different from a machine learning engineer, or from a normal developer calling a few APIs?"
- "If AI can write code, is learning to program still worth it? If yes, for how long, and what kind of programming?"

This is the first post in what is going to be a long series. I'm learning AI engineering, and documenting and sharing all of it as I go. This one covers the first chapter of the book, and what I think about it.

---

## AI Before ChatGPT:

AI is not something Sam Altman launched and announced overnight in November 2022. "Artificial intelligence", as the name suggests, is when a machine learns enough about something that we begin to trust it with the real-life thing. And it's been around, as an everyday part of our lives, for a good long time:

- Netflix recommending what to watch next.
- Gmail deciding whether an email is spam.
- Google Photos recognising faces.

These are machine learning models, and each one is focused on one particular thing. The spam filter can't recommend you a film. Its answers are simple too: spam or not spam, me or not me. Almost a yes-or-no thing.

Before ChatGPT, an app with a lot of AI meant building many different models, or buying each one from a company that built it. One model for one specific task -> one for spam, one for recommendations, one for images, and so on.

Today we also have **"foundation models"**, like the ones behind ChatGPT and Claude. They're so big, and trained on so much data, that they're generally good at text, images and a lot more "modalities" (kinds of data). Their outputs also aren't a simple yes or no. The book calls them "open-ended": "infinite possible outputs" from a finite vocabulary. That's why they're called "generative" (the "G" in ChatGPT).

---

## Tokens and Self-supervision:

Foundation models are built on "large language models", and large language models on plain "language models". Interestingly, the idea that we can somehow "model a language" is much older than I expected.

In "The Adventure of the Dancing Men" (1905), Sherlock Holmes cracks a code written in stick figures with simple statistics: "E" is the most common letter in English, so the most common stick figure must be "E". Later, the book says, Claude Shannon used more sophisticated statistics to decipher enemy messages during the Second World War. His work on modelling English came out in 1951, in a paper called "Prediction and Entropy of Printed English", and many of its ideas are still used in language models today. And yes, Anthropic's Claude is widely said to be named after him.

A language model reads text in **"tokens"**: pieces of text that mean something on their own. A token can be a whole word, a part of a word, or even a single character. Take "fatness": "fat" is a word in itself, "-ness" has a meaning of its own, and together they make a new word. The book's example is "cooking": "cook" + "ing".

Why tokens, and not individual letters or whole words?

- Thousands of words end in "-ness" -> learn that one token, and you understand a part of all of them.
- New words keep appearing -> the book's example, "chatgpting", is just "chatgpt" + "ing", so the model can still make sense of it.
- Letters carry no meaning on their own -> tokens are the goldilocks zone: fewer pieces than countless words, more meaning than mere letters.

When I was preparing for CLAT, I read *Word Power Made Easy*, which teaches exactly this to humans: learn the Latin and Greek roots, and you can understand words you've never seen. Tokens are word roots for machines.

The set of tokens a model knows is its "vocabulary". Mixtral 8x7B knows 32,000 tokens; GPT-4 knows 100,256. Newer models know even more.

Then there's how these new language models learn. Older machine learning models needed humans to label data by hand: "this image is a cat, this one is a dog". If a person charges about 5 cents to label one image, a million images cost $50,000. And it gets far more expensive when the labels need an expert: a doctor labelling medical scans charges a lot more than 5 cents.

**Language models skip that labelling hassle altogether, because the text is its own label.** Hide the next token, and the real next token is the answer. The book's example sentence, "I love street food.", gives six training examples, one for each token. `<BOS>` marks the beginning of the sequence, and `<EOS>` its end:

| What the model sees | What it should guess next |
| --- | --- |
| `<BOS>` | I |
| `<BOS>`, I | love |
| `<BOS>`, I, love | street |
| `<BOS>`, I, love, street | food |
| `<BOS>`, I, love, street, food | . |
| `<BOS>`, I, love, street, food, . | `<EOS>` |

Nobody had to label anything: the sentence itself holds every answer. That's "self-supervised learning", and there's a lot of text in the world to learn from.

---

## The Barrier That Went Down, and the One That Went Up:

Training a foundation model takes data, compute and talent that, in the book's words, "only a few organizations can afford". So those companies started renting their models out through APIs: "model as a service".

That cuts both ways:

- **Building an AI app** -> much easier. Instead of renting ten models from ten companies at ten prices, you rent one.
- **Building the model itself** -> much harder. Only a handful of rich companies can do it.

**One barrier came down for developers, and another went up around the models themselves.**

I'm not a big fan of oligopolies. And the last two years make me hopeful. Open-weight models keep coming: DeepSeek and the other Chinese models, and on 1 December 2026, Ergo, Amazon's first open-weight model, which anyone can download and modify.

What gives me even more hope is how vocally many people and organisations argue that open-source models should be protected as free speech (OpenClaw put it in five words on 13 December 2026: ["Open weight models are free speech"](https://x.com/openclaw/status/2131922735555379638)). As a libertarian and an advocate for open-source software, I share that view.

And since building AI apps got a lot easier, more people want to build them. The book defines "AI engineering" as "the process of building applications on top of readily available models", and calls it "one of the fastest-growing engineering disciplines". For budding developers like me, that's good news.

---

## Prompting, RAG and Fine-tuning:

An AI engineer mostly adapts a ready-made foundation model. The book introduces three ways to do it:

1. **Prompt engineering:** giving the model good enough instructions and context to get the output you want, without changing the model itself.
2. **RAG (retrieval-augmented generation):** connecting the model to your own data, so the relevant pieces are fetched and added to its instructions.
3. **Fine-tuning:** training the model further on your own examples, so its parameters, the numbers inside it, actually change.

Before I used Claude Code, I thought prompt engineering was a hype word: people looking for magic phrases, much like people looking for "SEO hacks". And I had good reasons to believe so. AI models get better every single day, so if your only plan is to learn a few cheap tricks, you're obviously going to lose. The models just have to get better at understanding the intent of a lay user, which isn't a very hard job, if you ask me.

Three things changed my mind: the book's explanation, my own experience with Claude Code, and this example from the book. Google's Gemini Ultra scored 83.7% on the MMLU benchmark, and 90.04% with a different prompting technique. Same model, better prompt.

I still think prompting isn't a skill in itself. An experienced music composer would get better music out of a model than me, because they can talk about pitch, pace and scale. Their expertise in the domain is what makes the prompt good, not the other way around.

I also learned that I'd underestimated the power of context. Ask Claude Code a question about a file in my project, and ask the plain Claude app the exact same question: the answers can differ a lot in quality. It's the same kind of model, but Claude Code can see my project, so it has far richer context to work with.

Adapting a model is also far quicker than building and training one from scratch. The book puts it as "ten examples and one weekend versus 1 million examples and six months".

---

## What AI Is Used For:

The book is honest that nobody agrees on how to divide AI's uses. Amazon Web Services puts business uses into three buckets:

- Customer experience.
- Employee productivity.
- Process optimisation.

A 2024 O'Reilly survey uses eight categories instead, and Huyen makes her own eight, from coding and writing to education, chatbots and workflow automation.

I like Amazon's version the most. Three buckets, and almost everything I've seen AI do fits into one of them. Maybe it's because I'm a developer myself: I can put myself in a tech company's shoes far more easily than in those of the survey-makers and consultancies, with their much more varied lists.

---

## What I Think AI Will and Won't Do:

Coding is "hands down the most popular use case", the book says. It then quotes both ends of the debate: Jensen Huang, the CEO of NVIDIA, says we should stop telling kids to learn to code, and plenty of engineers are convinced they'll never be replaced.

Both sides have their reasons, and their incentives. Huang has seen up close what these models can really do, but his conflict of interest is obvious: NVIDIA sells the chips they run on. The engineers see these models fail at simple tasks every day, but their conflict of interest, and their emotions, are just as obvious. I think AI will ultimately supplement us, not supplant us, or supersede us.

There are numbers to back this up. McKinsey researchers found that AI made developers about twice as productive at documentation, 25 to 50% more productive at generating and refactoring code, and barely more productive at highly complex tasks.

That matches my own view. In programming, I think AI is very helpful for documentation, maybe for code review, and for repetitive work, as long as that work can be generalised really well. Simple lead-generation websites are a good example: build a framework for making such sites, with the structure and decisions already made, and AI can do a lot of the repeated parts inside it. Again, supplement, not supplant. And that's good for clients too:

- Trying a new design style -> faster and cheaper, so clients can afford to try more of them.
- Documentation -> much easier to write and keep up to date.
- Switching to a new framework or library -> easier than it has ever been.

**AI can make me more productive, and it already has, but I don't think it can replace human intelligence.** I might be wrong; I'm not omniscient. But I don't think education, studying or learning programming has become worthless. We're still a long way from a post-scarcity world, where nobody has to work for a living.

---

## Final Thoughts:

I started the book thinking AI engineering was mostly hype on top of ChatGPT. It turns out it's an old idea that got very big, very expensive to build, and very cheap to use.

I still believe in learning engineering properly. And I want AI to make me faster while I do it. Again: supplement me, not supplant me.

Next, chapter two: what actually happens inside these models.

---

## Glossary:

The terms used in this post, in plain words, in the order you'd learn them:

- **Artificial intelligence (AI):** a machine that has learned enough about something that we trust it with the real-life task.
- **Machine learning (ML):** a way to build AI where the machine learns from examples instead of following rules a person wrote by hand.
- **Model:** what training produces, a file of learned numbers that takes an input (an email, a photo, a sentence) and gives an output (spam or not, a name, the next word).
- **Parameters:** the numbers inside a model that training adjusts. A model's size is counted in them: millions, billions, even trillions.
- **Training:** showing a model lots of examples so its parameters slowly get better at the task.
- **Labelling:** people tagging data by hand ("cat", "dog") so a model can learn from it. Slow and expensive at scale.
- **Supervised learning:** training on data that people have labelled.
- **Self-supervised learning:** training where the data labels itself, like guessing the next token of a sentence whose next token you already have.
- **Language model:** a model that has learned the statistics of a language, so it can guess which token is likely to come next.
- **Large language model (LLM):** a language model trained with self-supervision on a huge amount of text, with billions of parameters.
- **Token:** a piece of text a language model reads: a whole word, part of a word ("cook", "-ing") or a single character.
- **Vocabulary:** the full set of tokens a model knows.
- **Modality:** a kind of data, such as text, images, audio or video.
- **Multimodal model:** a model that works with more than one modality, like reading a photo and answering in text.
- **Foundation model:** a big, general-purpose model, language-only or multimodal, that many different apps can be built on top of.
- **Generative AI:** AI whose outputs are open-ended, like a paragraph or an image, rather than a fixed answer like yes or no. The "G" in ChatGPT.
- **Model as a service:** a company keeps its model on its own servers and rents it out; you send a request and pay per use.
- **API (application programming interface):** the agreed way one program asks another for something, such as your app sending a prompt to a model and getting the answer back.
- **Open-weight model:** a model whose trained parameters (its "weights") anyone can download, run and modify on their own machines.
- **Oligopoly:** a market controlled by a handful of big companies.
- **AI engineering:** building applications on top of ready-made foundation models, instead of training models from scratch.
- **Prompt:** the instructions and context you give a model.
- **Context:** everything the model can see when it answers: your prompt, the conversation so far, and any files or data you hand it.
- **Prompt engineering:** getting the output you want by improving the prompt and context, without changing the model.
- **RAG (retrieval-augmented generation):** fetching the relevant pieces of your own data and adding them to the prompt, so the model answers from them.
- **Fine-tuning:** training an existing model further on your own examples, so its parameters change.
- **Benchmark:** a standard test for comparing models. **MMLU** (Massive Multitask Language Understanding) is one: multiple-choice questions across 57 subjects.
- **Turing Test:** Alan Turing's 1950 idea: if a person chatting by text can't tell a machine from a human, the machine passes.
