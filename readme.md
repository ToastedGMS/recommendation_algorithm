# Recommendation Algorithm

This is a quick project I put together out of curiosity. During a music listening session I started wondering about how the streaming service I was using decided how to recommend songs to me. How did it know what I wanted to listen to? I ended up deciding to attempt to build a mini version of this system. Of course my code is not gonna rival Amazon or Spotify any time soon, but it serves as a tool to visualize how these bigger algorithms decide what a user might be inclined to consume next, be it a movie, a song, a post or even their next T-shirt.

---

# But What is a Recommendation Algorithm?

A recommendation algorithm is basically a decision making scoring system, design to suggest relevant content to a user based on data. This can be used anywhere, from e-commerce platforms, to streaming services, social networks, supply chain optimization, healthcare, and basically any industry where there is an advantage to be had in successfully predicting what a user might want next.

# Types of Recommendation Algorithms

The first thing I stumbled upon were the two major approaches to solving this problem, which I will shortly talk about below

## Collaborative Approach

Basically works by analyzing which titles users have rated, and recommending to user 1 titles that they have not yet consumed, that have been rated well by user 2 which has highly rated the same titles that user 1 did.

## Content-Based Approach

This approach works by giving each title it's sub-categories, and then recommending to users content which has been rated well and contains similar sub-categories to the content they liked. For this project, since the idea is building just a demonstrative algorithm, we will go with content based approach, because it doesn't require a big user-base to determine recommendations. This approach can work even from a single rating by a single user, putting together a list with all related content immediately.

---

# Research Sources

https://www.scientificamerican.com/article/how-recommendation-algorithms-work-and-why-they-may-miss-the-mark/

https://www.tigergraph.com/glossary/recommendation-algorithms/
