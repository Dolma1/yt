let availableKeywords = [
    'HTML',
    'css',
    'Tutorials',
    'JavaScript',
    'Web app Tutorial',
    'How to create a website',
];

const resultsBox = document.querySelector(".resultbox");
const inputBox = document.querySelector(".search-bar"); 

inputBox.onkeyup = function () {
    let result = [];
    let input = inputBox.value;
    if (input.length) {
        result = availableKeywords.filter((keyword) => {
            return keyword.toLowerCase().includes(input.toLowerCase());
        });
    }
    display(result);

    // if(!result.lenght){
    //     resultsBox.innerHTML = '';
    // }
};

function display(result) {
    const content = result.map((list) => {
        return "<li>" + list + "</li>"; 
    });
    resultsBox.innerHTML = "<ul>" + content.join('') + "</ul>";
}

// function selectInput(this) {
//     inputBox.value = list.innerHTML;
//     resultsBox.innerHTML = '';
// }