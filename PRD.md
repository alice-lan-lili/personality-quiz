# Product Requirements Document: What Boba Flavor Are You?

## 1. Title
**What Boba Flavor Are You?**

A personality quiz that matches users to their ideal boba flavor based on their personality traits and habits.

---

## 2. Purpose
Create an engaging, shareable personality quiz that helps users discover which boba flavor best matches their personality. This quiz will be fun, visually appealing, and provide users with personalized results they can relate to and share with friends.

---

## 3. How It Works

1. User lands on the quiz landing page
2. User clicks "Start Quiz" or similar CTA
3. User answers 5-8 multiple choice questions one at a time
4. Each question displays with 2-4 answer choices
5. User selects one answer per question (no multi-select)
6. User progresses through questions sequentially
7. After the final question, user is matched to one boba flavor
8. Results page displays:
   - The matched boba flavor name
   - Visual representation (drawing/image) of the boba flavor
   - Brief description explaining why they were matched to this flavor
9. User can share results or retake quiz

---

## 4. Contents

### Quiz Questions (5-8 total)

**Question 1: Weekend Plans**
- How do you prefer to spend your weekend?
  - A) Cozy at home with a good book or show
  - B) Out exploring new places and adventures
  - C) Socializing with friends at cafes or events
  - D) Balancing relaxation and productivity

**Question 2: Decision Making Style**
- When making decisions, you tend to:
  - A) Go with your gut instinct
  - B) Analyze all options carefully
  - C) Ask friends for their opinions
  - D) Take your time and consider pros/cons

**Question 3: Social Energy**
- Your ideal social setting is:
  - A) One-on-one deep conversations
  - B) Small group of close friends
  - C) Large gatherings and parties
  - D) Flexible - depends on the mood

**Question 4: Morning Routine**
- Your morning routine typically involves:
  - A) Slow start, savoring quiet moments
  - B) Quick and efficient, ready to tackle the day
  - C) Social check-ins and catching up
  - D) A mix of structure and spontaneity

**Question 5: Handling Stress**
- When you're stressed, you:
  - A) Retreat to find peace and calm
  - B) Channel it into focused productivity
  - C) Talk it out with others
  - D) Balance self-care with action

**Question 6: Aesthetic Preference**
- You're drawn to:
  - A) Soft, muted, and calming tones
  - B) Bold, vibrant, and energetic colors
  - C) Warm, inviting, and friendly vibes
  - D) Balanced mix of classic and modern

**Question 7: Adventure Level**
- Your comfort zone is:
  - A) Familiar routines and trusted favorites
  - B) Always trying something new
  - C) Mix of tried-and-true with occasional surprises
  - D) Adaptable to whatever comes your way

**Question 8: Energy Throughout the Day**
- Your energy pattern is:
  - A) Steady and consistent
  - B) High energy, always on the go
  - C) Peaks during social interactions
  - D) Varies but generally balanced

### Boba Flavor Options
- Taro
- Matcha
- Milk Tea
- Thai Tea
- Strawberry Milk
- Fruit Tea
- Green Tea

### Scoring Logic
Each answer choice will be weighted toward specific boba flavors. The quiz will calculate which flavor has the highest match score based on all responses.

**Assumption:** Each question's answer choices map to different flavor preferences. For example:
- Taro: Calm, introspective, prefers familiar comforts
- Matcha: Balanced, thoughtful, appreciates tradition
- Milk Tea: Classic, reliable, steady personality
- Thai Tea: Bold, adventurous, energetic
- Strawberry Milk: Sweet, social, warm personality
- Fruit Tea: Fresh, vibrant, outgoing
- Green Tea: Refreshing, adaptable, balanced

---

## 5. What We Need

### Functional Requirements
- Multiple choice quiz interface
- One answer selection per question (radio buttons or single-select buttons)
- Sequential question flow (one question at a time)
- Scoring algorithm to match responses to boba flavors
- Single final match result (no ties - algorithm must ensure one winner)
- Results page with:
  - Matched boba flavor name
  - Visual representation (drawing/image) of the boba flavor
  - Brief justification description (2-3 sentences explaining the match)

### Design Requirements
- Neutral color palette that doesn't influence decisions
  - Suggested: Soft grays, beiges, light pastels, or muted tones
- Images/illustrations for multiple choice answers (similar to BuzzFeed style)
- Cute, artistic visuals throughout
- End page with drawing or image of the matched boba flavor
- Modern, clean UI with good UX practices
- Mobile-responsive design

### Technical Requirements
- Web-based application (assumption: HTML/CSS/JavaScript or modern framework)
- State management for tracking user answers
- Results calculation logic
- Image assets for boba flavors and quiz visuals

---

## 6. What We Don't Need

- Repetitive questions
- Questions that relate too much to food or drinks
- Colors that evoke certain emotional responses (e.g., avoid red for passion, blue for calm)
- Non-personality and non-habit related questions
- Multi-select questions
- Multiple final matches (must be one definitive result)
- User accounts or login
- Data persistence (assumption: quiz can be retaken without saving history)

---

## 7. Definition of Done

The final product should be:

1. **Functional:**
   - Complete quiz flow from start to finish
   - All 5-8 questions working with proper answer selection
   - Accurate matching algorithm producing one result
   - Results page displaying match with description

2. **Visual:**
   - BuzzFeed-style quiz interface with cute, artistic visuals
   - Neutral color scheme throughout
   - Images/illustrations for answer choices where appropriate
   - High-quality drawing or image of boba flavor on results page
   - Polished, modern UI/UX

3. **User Experience:**
   - Smooth navigation between questions
   - Clear progress indication
   - Engaging and fun to take
   - Shareable results
   - Mobile-friendly

4. **Quality:**
   - No bugs or broken functionality
   - All questions display correctly
   - Results are logical and make sense
   - Descriptions are well-written and personalized

---

## 8. Miscellaneous

### Boba Flavor Options
- Taro
- Matcha
- Milk Tea
- Thai Tea
- Strawberry Milk
- Fruit Tea
- Green Tea

### Assumptions & Questions for Confirmation

1. **Scoring Algorithm:**
   - **Assumption:** Each answer choice contributes points to specific flavors. The flavor with the highest total score wins.
   - **Question:** Should all questions have equal weight, or should some questions be more important in determining the match?

2. **Question Count:**
   - **Assumption:** 8 questions provide good balance between engagement and completion rate.
   - **Question:** Do you prefer 5, 6, 7, or 8 questions? (Currently included 8)

3. **Answer Choice Count:**
   - **Assumption:** Mix of 2-choice and 4-choice questions for variety.
   - **Question:** Should all questions have the same number of choices, or is a mix acceptable?

4. **Visual Assets:**
   - **Assumption:** Need illustrations/images for:
     - Answer choice visuals (where applicable)
     - 7 boba flavor images for results page
     - General quiz UI elements
   - **Question:** Do you have existing assets, or should we plan for placeholder/stock images?

5. **Technology Stack:**
   - **Assumption:** Web-based (HTML/CSS/JavaScript or React/Vue/etc.)
   - **Question:** Any preference for framework or vanilla JS?

6. **Results Description:**
   - **Assumption:** Each flavor needs a unique 2-3 sentence description explaining the personality match.
   - **Question:** Should I draft these descriptions, or will you provide them?

7. **Tie-Breaking:**
   - **Assumption:** Algorithm will be designed to prevent exact ties, but if one occurs, we'll use a default or random selection.
   - **Question:** How should we handle edge cases where scores are very close?

8. **Question Topics:**
   - **Assumption:** Questions focus on personality traits, habits, preferences, and social behaviors (avoiding food/drink directly).
   - **Question:** Are the proposed questions aligned with your vision, or would you like adjustments?

### Risks & Considerations

1. **Visual Design:** Need to ensure neutral colors don't make the quiz boring - balance is key.
2. **Matching Logic:** Ensuring the algorithm produces logical, relatable matches that users will find accurate.
3. **Completion Rate:** Too many questions might reduce completion - 5-8 is a good range.
4. **Asset Creation:** May need to source or create boba flavor illustrations/images.

### Gaps to Fill

1. **Exact scoring weights** for each answer-to-flavor mapping
2. **Results descriptions** for each of the 7 boba flavors
3. **Visual style guide** (specific color codes, illustration style)
4. **Question order** (should questions be randomized or fixed?)
5. **Progress indicator** design (progress bar, question counter, etc.)

---

## Next Steps

1. Review and confirm assumptions
2. Finalize question set and answer choices
3. Define scoring algorithm and flavor mappings
4. Write results descriptions for each flavor
5. Create visual design mockups
6. Develop technical implementation plan
7. Source/create visual assets
8. Build and test quiz
9. Refine based on feedback

---

**Document Version:** 1.0  
**Last Updated:** [Current Date]  
**Status:** Draft - Awaiting Confirmation


