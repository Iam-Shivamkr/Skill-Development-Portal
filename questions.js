// Questions: quiz[skill][level] is an array. "correct" is the index of the right option.
const quiz = {
  html: {
    beginner: [
      {
        text: "What does HTML stand for?",
        options: [
          "Hyperlink Markup Language",
          "HighText Machine Language",
          "HyperText Markup Language",
        ],
        correct: 2,
      },
      {
        text: "Which HTML element is used for the largest heading?",
        options: ["<h1>", "<heading>", "<h6>"],
        correct: 0,
      },
      {
        text: "Which tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>"],
        correct: 1,
      },
      {
        text: "Which HTML element is used to insert a line break?",
        options: ["<br>", "<break>", "<lb>"],
        correct: 0,
      },
      {
        text: "Which element defines a paragraph?",
        options: ["<para>", "<text>", "<p>"],
        correct: 2,
      },
      {
        text: "Which attribute gives the image file location on an <img> element?",
        options: ["href", "src", "alt"],
        correct: 1,
      },
      {
        text: "Which element creates an unordered list?",
        options: ["<ol>", "<ul>", "<li>"],
        correct: 1,
      },
      {
        text: "What is the alt attribute of an image used for?",
        options: [
          "The image's width",
          "The image's file location",
          "Text that describes the image",
        ],
        correct: 2,
      },
      {
        text: "Which element holds the content shown on the page?",
        options: ["<body>", "<head>", "<meta>"],
        correct: 0,
      },
      {
        text: "Which input type lets the user pick only one option in a group?",
        options: ["checkbox", "radio", "text"],
        correct: 1,
      },
    ],
    intermediate: [
      {
        text: "What is the purpose of the lang attribute on <html>?",
        options: [
          "Declares the language of the page",
          "Translates the page",
          "Chooses the programming language",
        ],
        correct: 0,
      },
      {
        text: "Which element is meant for the main navigation links?",
        options: ["<menuitem>", "<header>", "<nav>"],
        correct: 2,
      },
      {
        text: "Which attribute connects a <label> to an input?",
        options: ["name", "for", "link"],
        correct: 1,
      },
      {
        text: "Which element defines a table row?",
        options: ["<td>", "<tr>", "<th>"],
        correct: 1,
      },
      {
        text: "What does the required attribute do in a form?",
        options: [
          "Fills the field automatically",
          "Hides the field until needed",
          "Blocks submission while the field is empty",
        ],
        correct: 2,
      },
      {
        text: "Which meta tag helps a page scale on phones?",
        options: ["viewport", "charset", "author"],
        correct: 0,
      },
      {
        text: "Which element is for self-contained content such as a blog post?",
        options: ["<span>", "<article>", "<aside>"],
        correct: 1,
      },
      {
        text: "Which attribute must be unique on a page?",
        options: ["class", "name", "id"],
        correct: 2,
      },
      {
        text: "Which input type checks for an email format?",
        options: ["email", "text", "mail"],
        correct: 0,
      },
      {
        text: 'What does target="_blank" do on a link?',
        options: [
          "Clears the current page",
          "Opens the link in a new tab",
          "Downloads the link",
        ],
        correct: 1,
      },
    ],
    advanced: [
      {
        text: "What does <!doctype html> do?",
        options: [
          "Imports the HTML library",
          "Tells the browser to use standards mode",
          "Validates the page",
        ],
        correct: 1,
      },
      {
        text: "What does the defer attribute do on an external script?",
        options: [
          "Stops it from running",
          "Runs it before any HTML loads",
          "Runs it after the HTML is parsed",
        ],
        correct: 2,
      },
      {
        text: "What are attributes starting with data- used for?",
        options: [
          "Storing custom data on elements",
          "Connecting to a database",
          "Encrypting content",
        ],
        correct: 0,
      },
      {
        text: "Which element offers different image sources for different screens?",
        options: ["<gallery>", "<picture>", "<imageset>"],
        correct: 1,
      },
      {
        text: "What is the default type of a <button> inside a form?",
        options: ["button", "reset", "submit"],
        correct: 2,
      },
      {
        text: "What does aria-label provide?",
        options: [
          "An accessible name for an element",
          "A visible tooltip",
          "A CSS class name",
        ],
        correct: 0,
      },
      {
        text: "Which element should hold the unique primary content of a page?",
        options: ["<section>", "<main>", "<div>"],
        correct: 1,
      },
      {
        text: "Which attribute lets an image wait to load until it is near the screen?",
        options: ['loading="lazy"', 'defer="true"', 'async="image"'],
        correct: 0,
      },
      {
        text: "Which element groups related form controls?",
        options: ["<group>", "<formset>", "<fieldset>"],
        correct: 2,
      },
      {
        text: "Which element shows a caption for a <figure>?",
        options: ["<caption>", "<figcaption>", "<legend>"],
        correct: 1,
      },
    ],
  },
  css: {
    beginner: [
      {
        text: "What does CSS stand for?",
        options: [
          "Creative Style System",
          "Cascading Style Sheets",
          "Computer Styled Sections",
        ],
        correct: 1,
      },
      {
        text: "Which property changes the text colour?",
        options: ["font-color", "text-color", "color"],
        correct: 2,
      },
      {
        text: "Which property changes the background colour?",
        options: ["background-color", "color-background", "bgcolor"],
        correct: 0,
      },
      {
        text: 'How do you select an element with id "menu"?',
        options: [".menu", "#menu", "menu"],
        correct: 1,
      },
      {
        text: 'How do you select elements with class "card"?',
        options: [".card", "#card", "*card"],
        correct: 0,
      },
      {
        text: "Which property changes the size of text?",
        options: ["text-size", "font-style", "font-size"],
        correct: 2,
      },
      {
        text: "Which property adds space inside an element's border?",
        options: ["margin", "padding", "spacing"],
        correct: 1,
      },
      {
        text: "Which property adds space outside an element's border?",
        options: ["padding", "margin", "gap"],
        correct: 1,
      },
      {
        text: "Which value makes text bold with font-weight?",
        options: ["heavy-text", "strong", "bold"],
        correct: 2,
      },
      {
        text: "Which property centres the text inside a block?",
        options: ["text-align", "align-text", "font-align"],
        correct: 0,
      },
    ],
    intermediate: [
      {
        text: "What are the parts of the box model?",
        options: [
          "Margin, padding, content, white-space",
          "Content, padding, border, margin",
          "Width, height, colour, font",
        ],
        correct: 1,
      },
      {
        text: "What is the main difference between Flexbox and Grid?",
        options: [
          "Flexbox is one-dimensional, Grid is two-dimensional",
          "Grid is one-dimensional, Flexbox is two-dimensional",
          "There is no difference",
        ],
        correct: 0,
      },
      {
        text: "Which property aligns flex items along the main axis?",
        options: ["align-items", "text-align", "justify-content"],
        correct: 2,
      },
      {
        text: "What does box-sizing: border-box do?",
        options: [
          "Adds a border to every box",
          "Includes padding and border in the width",
          "Removes the margin",
        ],
        correct: 1,
      },
      {
        text: "Which rule applies styles on narrow screens?",
        options: ["@screen-size", "@media", "@responsive"],
        correct: 1,
      },
      {
        text: "Which unit is relative to the root font size?",
        options: ["px", "pt", "rem"],
        correct: 2,
      },
      {
        text: "Which selector targets an element while the mouse is over it?",
        options: [":hover", ":active-mouse", "::over"],
        correct: 0,
      },
      {
        text: "Which property creates space between flex or grid items?",
        options: ["spacing", "gap", "item-margin"],
        correct: 1,
      },
      {
        text: "Which position value places an element relative to the viewport?",
        options: ["relative", "static", "fixed"],
        correct: 2,
      },
      {
        text: "What does display: none do?",
        options: [
          "Removes the element from the layout",
          "Makes it transparent but keeps its space",
          "Moves it off the bottom",
        ],
        correct: 0,
      },
    ],
    advanced: [
      {
        text: "Which selector has the highest specificity?",
        options: [".nav.active", "#nav", "nav ul li a"],
        correct: 1,
      },
      {
        text: "What does 1fr mean in CSS Grid?",
        options: [
          "One fixed row",
          "One share of the free space",
          "One font size unit",
        ],
        correct: 1,
      },
      {
        text: "How do you declare a CSS custom property?",
        options: [
          "$main-color: blue;",
          "var main-color = blue;",
          "--main-color: blue;",
        ],
        correct: 2,
      },
      {
        text: "Which function reads a custom property?",
        options: ["var()", "get()", "prop()"],
        correct: 0,
      },
      {
        text: "What does position: absolute position an element against?",
        options: [
          "Always the viewport",
          "Its nearest positioned ancestor",
          "Its previous sibling",
        ],
        correct: 1,
      },
      {
        text: "What does z-index need to work on a normal block element?",
        options: ["A border", "A fixed width", "A position other than static"],
        correct: 2,
      },
      {
        text: "What does the selector h2 + p match?",
        options: [
          "A p immediately after an h2",
          "Every p inside an h2",
          "Every h2 and every p",
        ],
        correct: 0,
      },
      {
        text: "Which property changes how long a transition takes?",
        options: ["animation-speed", "transition-duration", "transition-time"],
        correct: 1,
      },
      {
        text: "What does repeat(3, 1fr) create?",
        options: [
          "Three equal columns or tracks",
          "One column repeated on hover",
          "Three rows of 1 pixel",
        ],
        correct: 0,
      },
      {
        text: "Which function sets a minimum, preferred and maximum value?",
        options: ["range()", "limit()", "clamp()"],
        correct: 2,
      },
    ],
  },
  javascript: {
    beginner: [
      {
        text: "Which keyword declares a variable that cannot be reassigned?",
        options: ["const", "let", "var"],
        correct: 0,
      },
      {
        text: "What is the index of the first item in an array?",
        options: ["1", "0", "-1"],
        correct: 1,
      },
      {
        text: "Which operator checks value and type are equal?",
        options: ["==", "=", "==="],
        correct: 2,
      },
      {
        text: "Which method prints to the browser console?",
        options: ["console.log()", "print()", "document.print()"],
        correct: 0,
      },
      {
        text: "How do you write a single-line comment?",
        options: ["<!-- comment -->", "// comment", "# comment"],
        correct: 1,
      },
      {
        text: "Which property gives the number of items in an array?",
        options: ["length", "size", "count"],
        correct: 0,
      },
      {
        text: 'What does "5" + 2 give?',
        options: ["7", "An error", '"52"'],
        correct: 2,
      },
      {
        text: "Which symbol pairs are used to create an object?",
        options: ["[ ]", "{ }", "( )"],
        correct: 1,
      },
      {
        text: "Which keyword sends a value back from a function?",
        options: ["break", "return", "send"],
        correct: 1,
      },
      {
        text: "Which event happens when a button is pressed with the mouse?",
        options: ["press", "hover", "click"],
        correct: 2,
      },
    ],
    intermediate: [
      {
        text: "What does document.querySelector() return?",
        options: [
          "The first matching element",
          "All matching elements",
          "The last matching element",
        ],
        correct: 0,
      },
      {
        text: "What does querySelector return when nothing matches?",
        options: ["0", "null", "An empty string"],
        correct: 1,
      },
      {
        text: "Which method adds an item to the end of an array?",
        options: ["push()", "pop()", "shift()"],
        correct: 0,
      },
      {
        text: "Which property safely sets plain text on an element?",
        options: ["innerStyle", "valueText", "textContent"],
        correct: 2,
      },
      {
        text: "What type is the value of a radio input?",
        options: ["number", "string", "boolean"],
        correct: 1,
      },
      {
        text: "Which method attaches a click handler?",
        options: ["onEvent()", "addEventListener()", "attachClick()"],
        correct: 1,
      },
      {
        text: "What does typeof [] return?",
        options: ['"array"', '"list"', '"object"'],
        correct: 2,
      },
      {
        text: "Which method creates a new array by transforming each item?",
        options: ["map()", "forEach()", "find()"],
        correct: 0,
      },
      {
        text: 'What does Number("8") return?',
        options: ['"8"', "8", "NaN"],
        correct: 1,
      },
      {
        text: "Which method creates a new element?",
        options: [
          "document.newElement()",
          "document.addElement()",
          "document.createElement()",
        ],
        correct: 2,
      },
    ],
    advanced: [
      {
        text: "What is a closure?",
        options: [
          "A way to close the browser",
          "A loop that has ended",
          "A function that keeps access to its outer scope",
        ],
        correct: 2,
      },
      {
        text: "Which runs first after the current code finishes?",
        options: [
          "A setTimeout with 0 delay",
          "A resolved Promise callback",
          "They always run together",
        ],
        correct: 1,
      },
      {
        text: "What does an async function always return?",
        options: ["A string", "A Promise", "undefined"],
        correct: 1,
      },
      {
        text: "What does await do?",
        options: [
          "Freezes the whole browser",
          "Cancels the Promise",
          "Pauses the async function until the Promise settles",
        ],
        correct: 2,
      },
      {
        text: "What is event delegation?",
        options: [
          "One parent listener handles events from its children",
          "Sending events to a server",
          "Removing all listeners",
        ],
        correct: 0,
      },
      {
        text: "What does the spread syntax [...items] create?",
        options: [
          "A deep copy of the array",
          "A shallow copy of the array",
          "A reference to the same array",
        ],
        correct: 1,
      },
      {
        text: "What does filter() return?",
        options: [
          "The first item that passes",
          "The original array, changed",
          "A new array of items that pass the test",
        ],
        correct: 2,
      },
      {
        text: "What does 0.1 + 0.2 === 0.3 evaluate to?",
        options: ["false", "true", "undefined"],
        correct: 0,
      },
      {
        text: "What does JSON.parse() do?",
        options: [
          "Turns an object into a string",
          "Turns a JSON string into a value",
          "Checks a file exists",
        ],
        correct: 1,
      },
      {
        text: "What happens when you reassign a const variable?",
        options: [
          "A TypeError is thrown",
          "The value changes silently",
          "A new variable is made",
        ],
        correct: 0,
      },
    ],
  },
};
