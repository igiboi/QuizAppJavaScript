const state = {
  currentTopicIndex: 0,
  currentSlideIndex: 0,
  currentScreen: "slide", // "slide" | "quiz" | "challenge" | "results"
  score: 0,
  totalChallenges: 0,
};

function checkMultipleChoice({ answer }, userAnswer) {
  return answer === userAnswer;
}

function runCodeChallenge(codeChallenge, userCode) {
  const results = codeChallenge.tests.map(test => {
    const paramNames = test.input.map((_, i) => `arg${i}`);
    const fn = new Function(...paramNames, userCode);
    const actual = fn(...test.input);
    const passed = actual === test.expected;
    return { input: test.input, expected: test.expected, actual, passed };
  });

  const passed = results.every(result => result.passed);

  return { passed, results };
}

function advanceState() {
  if (state.currentScreen === "slide") {
    if (state.currentSlideIndex < topics[state.currentTopicIndex].slides.length - 1) {
      state.currentSlideIndex++;
    } else {
      state.currentScreen = "quiz";
    }
  } else if (state.currentScreen === "quiz") {
    state.currentScreen = "challenge";
  } else if (state.currentScreen === "challenge") {
    if (state.currentTopicIndex < topics.length - 1) {
      state.currentTopicIndex++;
      state.currentSlideIndex = 0;
      state.currentScreen = "slide";
    } else {
      state.currentScreen = "results";
    }
  }
}
