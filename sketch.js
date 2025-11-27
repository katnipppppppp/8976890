//Prototype of Project 2: Divination
//by Heeya Mody
//faculty: Xin Xin and Aarati Akkapeddi

// This experience aims to explore our more cynical needs and desires - the instinctual part of the mind that contains sexual and aggressive drives and hidden memories
// By phrasing the statements from the superego as "society expects us to ...", "we are expected to ..." or "we should ...", this divination process aims to show the societal expectations implemented onto us and how the construct of society forces us to repress certain aspects of ourselves.
// Framing the answer the superego gives in the form of an entity other than you imposing ideas onto you further exposes our true 'cynical' needs and desires.
// This divination ritual is a critique of the view that the superego is an ‘angel’, as it is actually just a construct implemented onto us by society

//https://www.rivescript.com/docs/tutorial - for simple chatbot
//https://rednoise.org/rita/reference/RiTa/markov/index.html
//https://rednoise.org/rita/index.html#examples
//https://rednoise.org/rita/examples/p5/RandomRhymes/#source
//https://rednoise.org/rita/examples/p5/HaikuGrammar/#source

// keep track of what scene you're on
var currentScene;

// checks if you clicked on the mouse (for resetting the scene)
var mouse = false;

let fig;

let idEmo = "";
let superEmo = "";
let emoI;
let emoS;

let data;
let rand;
let inpt;

let inptList;

let rhymes, word;
let rhymesList;

let statementsList = [];
let outputStatement = "";
let outputLists = [];
let outputListsNew = [];
let outputListFinal = [];

function preload(){
  let url = "freud.json";
  data = loadJSON(url);
  
  fig = loadImage('figure.png');
}

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER);
  // rectMode(CENTER);
  // console.log(data);
  
  // draw the first scene at the start
  drawScene0();
  
  //checks first if our currentScene is supposed to be 1
  if (currentScene === 1) {
    //will only be true one time, immediatly after a mouseClick event happens
    if (mouse === true) {
      //sets the variable of mouse back to false so it only triggers once
      mouse = false;
    }
    
    //regardless, if the currentScene is "1", will be drawing scene1
    drawScene1();
  
  } else if(currentScene === 2) {  // same thing as above, just with next scene
    if (mouse === true) {
      mouse = false;
    }
    
    drawScene2(); 
    
  } else if(currentScene === 3) {
    if (mouse === true) {
      mouse = false;
    }
    
    drawScene3(); 
  }
  
  // findRhymes();
}

// function draw() {
//   background(220);
  
//   // fortune(radio.selected().value);
//   // text(outputStatement, width/2, height/2);
  
// //   textAlign(RIGHT);
// //   textSize(36);
// //   text(word, 280, 40);

// //   textAlign(LEFT);
// //   textSize(14);
// //   textLeading(17);
// //   text(rhymes, 30, 73);
// }

var drawScene0 = function() {
  currentScene = 0;
  
  background(150);
  
  fig.resize(300, 300);
  image(fig, width/2-150, height/2-170);
  
  textSize(15);
  fill(0);
  text(`This is you.`, width/2, height - 50);
  
  //next scene button
  buttonN = createButton('next →');
  // button.position(width/2+208, height/2+190);
  buttonN.mousePressed(drawScene0Id);
};




var drawScene0Id = function() {
  currentScene = 0.3;
  
  buttonN.remove();
  
  background(115, 88, 135);
  
  textSize(35);
  fill(81, 37, 97);
  text("ID", width/2, 70);
  
  textSize(18);
  fill(118, 47, 97);
  text(`Your id is the animal in you 
that wants to be happy. It consists 
of your fears, desires, needs and 
physical pleasures, such as your 
animalistic, violent or sexual instincts.`, width/2, 110);
  
  textSize(12);
  fill(215, 207, 100);
  text("Pick an emoji to represent your id:", width/2-10, height-90);
  
  idEmo = createInput("");
  idEmo.position(width-83, height-106);
  idEmo.size(20);
  
  //next scene button
  buttonS1 = createButton('submit');
  buttonS1.position(width-110, height-70);
  buttonS1.mousePressed(drawScene0Super);
};

var drawScene0Super = function() {
  currentScene = 0.6;
  
  buttonS1.remove();
  idEmo.remove();
  
  background(100, 169, 215);
  
  textSize(35);
  fill(87, 119, 183);
  text("SUPEREGO", width/2, 70);
  
  textSize(18);
  fill(84, 114, 183);
  text(`Your superego is all the 
external factors that pressure you 
to be something else, sourced from 
the world around you and consisting 
of expectations, pressures, rules 
and relationships`, width/2, 110);
  
  textSize(12);
  fill(215, 207, 100);
  text("Pick an emoji to represent your superego:", width/2-23, height-90);
  
  superEmo = createInput("");
  superEmo.position(width-83, height-106);
  superEmo.size(20);
  
  //next scene button
  buttonS2 = createButton('submit');
  buttonS2.position(width-110, height-70);
  buttonS2.mousePressed(drawScene0Comb);
  
};




var drawScene0Comb = function() {
  currentScene = 0.9;
  
  buttonS2.remove();
  superEmo.remove();
  
  emoI = idEmo.value();
  emoS = superEmo.value();
  console.log(emoS);
  
  background(215, 157, 100);
  
  textSize(15);
  text(`A tension exists between your id and 
superego. Due to societal norms and 
rules, we subconsciously repress our 
natural needs and desires (id) to meet 
expectations (superego), which in turn 
causes unexplainable behavior to surface.`, width/2, 70);
  
  textSize(60);
  text(emoI, width/2-50, height/2+60);
  text(emoS, width/2+50, height/2+60);
  
  textSize(15);
  fill(115, 88, 135);
  text("id", width/2-50, height/2+100);
  fill(82, 146, 189);
  text("superego", width/2+50, height/2+100);
  
  //next scene button
  buttonN1 = createButton('next →');
  buttonN1.position(width-110, height-70);
  buttonN1.mousePressed(drawScene1);
  
};







var drawScene1 = function() {
  currentScene = 1;
  
  buttonN1.remove();
  
  background(200);
  
  //instructions
  textSize(15);
  fill(0);
  text(`Write down a thought or question, like an 
inner struggle or something that's bothering you, 
and choose which category it corresponds to most.`, width/2, height/2);
  
  //user input box
  inpt = createInput("");
  inpt.size(390);
  
  radio = createRadio();
  radio.option("fears");
  radio.option("desires");
  radio.option("violence");
  radio.option("food & drink");
  radio.option("politics");
  radio.selected("fears");
  
  //submit button
  buttonS = createButton('submit');
  // button.position(width/2+208, height/2+190);
  buttonS.mousePressed(drawScene2);
};

var drawScene2 = function() {
  currentScene = 2;
  
  inpt.remove();
  // radio.option("fears").remove();
  // radio.option("desires").remove();
  // radio.option("violence").remove();
  // radio.option("food & drink").remove();
  // radio.option("politics").remove();
  buttonS.remove();
  
  background(215, 157, 100);
  
  fortune(radio.selected().value);
  textAlign(LEFT);
  text(outputStatement, width/2, 70, 150, 150);
  
  textSize(70);
  text(emoI, width/4-50, height/2+100);
  
  line(width/3, height/2+50, width/3+50, height/2+20);
  line(width/3, height/2+50, width/3+30, height/2);
};


function fortune(id){
  //make input into list
  inptList = split(inpt.value(), ' ');
  console.log(inptList);
  
  //choose random word from input list
  let wordRand = int(random(0, inptList.length));
  // console.log(wordRand);
  word = inptList[wordRand];
  console.log(word);
  
  //find rhymes
  let tmp = [];
  // do {
  tmp = RiTa.rhymes(word, { limit: 50 });
  // }
  // while (tmp.length > 0 && tmp.length < 45)
  
  rhymes = tmp.join(" ");
  
  //make rhymes into a list
  rhymesList = split(rhymes, ' ');
  console.log(rhymesList);
  
  //make output statements into lists
  for(let i = 0; i <= data.id.length - 1; i++){
    
    // rand = int(random(0, data.id[i].statement.length));
    
    if(data.id[i].category == id){
      statementsList = data.id[i].statement;
    }
    for(let j = 0; j <= statementsList.length - 1; j++){
      // outputLists[j] = [];
      outputLists[j] = statementsList[j].split(' ');
      // outputListsNew = outputLists.split(',');
    }
  }
  
  // console.log(statementsList);
  console.log(outputLists + "I AM OUTPUT LIST");
  console.log(outputListsNew + "I AM OUTPUT FINAL LIST");
  
  for(let i = 0; i <= outputLists.length - 1; i++){
    for(let j = 0; j <= rhymesList.length - 1; j++){
      if(outputLists[i] == rhymesList[j]){
        outputListFinal = outputLists;
        console.log(outputListFinal);
  
        let separator = ' ';
        outputStatement = join(outputListFinal, separator);
      }
      else {
        //choose random output from category
        for(let x = 0; x <= data.id.length - 1; x++){
    
          rand = int(random(0, data.id[x].statement.length));

          if(data.id[x].category == id){
            outputStatement = data.id[x].statement[rand];
          }
        }
      }
    }
  }
  
  console.log(rand);
  console.log(outputStatement);
}