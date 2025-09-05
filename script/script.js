const levelContent = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => displayLevel(data.data))
}
// lesson-Btn-remove 
const removeActive = () => {
    const lessonRemoveactive = document.querySelectorAll('.lesson-Btn-remove');
    lessonRemoveactive.forEach(btn => {
        btn.classList.remove('active')
    })
}

// click button 
const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive()
            const clickBtn = document.getElementById(`lesson-btn-${id}`);
            clickBtn.classList.add('active')
            displayLevelWord(data.data)
        })
}


const displayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';

    if(words.length == 0){
        wordContainer.innerHTML = `
            <div class="col-span-full text-center bg-gray-100 py-5 rounded-xl space-y-2">
                <img class="mx-auto" src="./assets/alert-error.png"/>
                <p class="text-xl font-medium text-gray-400 font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-4xl font-bold font-bangla">নেক্সট Lesson এ যান।</h2>
            </div>
        `;

    }

    words.forEach(word => {
        console.log(word)
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="bg-white p-5 rounded-xl shadow-sm text-center py-10 px-5 space-y-5">
            <h2 class="font-bold text-2xl">${word.word}</h2>
            <p class="font-semibold ">Meaning/Pronounciation</p>
            <div class="font-bangla font-bold text-2xl">"${word.meaning}/${word.pronunciation}"</div>
            <div class="flex justify-between items-center">
                <button class="btn bg-blue-100 hover:bg-blue-300"><i class="fa-solid fa-circle-info"></i></button>
                <button class=" btn  bg-blue-100 hover:bg-blue-300"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `;
        wordContainer.append(card)
    })

}



const displayLevel = (levels) => {
    const getContaner = document.getElementById('level-container');
    getContaner.innerHTML = '';

    for (const level of levels) {
        const levelButton = document.createElement('div')


        levelButton.innerHTML = `
                <button id="lesson-btn-${level.level_no}"
                onclick="loadLevelWord(${level.level_no})" href="#" class="btn btn-outline btn-primary lesson-Btn-remove"><i class="fa-solid fa-book-open"></i>Lesson-${level.level_no}</button>
                `;
        getContaner.append(levelButton)
    }
}
// function call for lesson button show
levelContent()

