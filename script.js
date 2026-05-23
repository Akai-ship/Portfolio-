// SCROLL TO PROJECTS

function scrollProjects(){

    document.getElementById("projects")
    .scrollIntoView({

        behavior:"smooth"

    });

}

// PROJECT BUTTON

function showProject(){

    alert(

        "Calculator Project\n\n" +

        "Built using Python with:\n\n" +

        "- Mathematical operations\n" +

        "- Conditions\n" +

        "- Loops\n" +

        "- Interactive logic"

    );

}

// CONTACT BUTTON

function contactInfo(){

    alert(

        "Contact Information\n\n" +

        "Email:\n" +

        "Hlungwaniakani5999@gmail.com"

    );

}

// TYPING EFFECT

var typed = new Typed(".typing", {

    strings:[

        "Narrative Designer",

        "Game Developer",

        "Python Programmer",

        "Worldbuilder"

    ],

    typeSpeed:70,

    backSpeed:40,

    loop:true

});