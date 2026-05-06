document.addEventListener("DOMContentLoaded",function(){
    const searchButton =document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle= document.querySelector(".easy-progress");
    const mediumProgressCircle=document.querySelector(".medium-progress");
    const hardProgressCircle=document.querySelector(".hard-progress");
    const easyLabel=document.getElementById("easy-label");
    const mediumLabel=document.getElementById("medium-label");
    const hardLabel=document.getElementById("hard-label");
    const cardStatsContainer=document.querySelector(".stats-card");




    //retrun true or false based on a regex
    function validateUsername(username){
        if(username.trim() == ""){
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-z0-9_-]{1,15}$/;
        const isMatching = regex.test(username);


        if(!isMatching){
            alert("Invalid Username");
        }
        return isMatching;
    }

    async function fetchUserDetails(username){

        // const url = `https://leetcode.com/graphql/`
        try{
            searchButton.textContent="Searching...";
            searchButton.disabled=true;

            const proxyUrl = `https://cors-anywhere.herokuapp.com/`//cross anyware search in google
            const targetUrl = `https://leetcode.com/graphql/`;
            //concated both url proxy and target url:-`https://cors-anywhere.herokuapp.com/`+`https://leetcode.com/graphql/`;
            const myHeaders =new Headers();
            myHeaders.append("content-type","application/json");

            const graphql = JSON.stringify({
             query: "\n    query userSessionProgress($username: String!) {\n  allQuestionsCount {\n    difficulty\n    count\n  }\n  matchedUser(username: $username) {\n    submitStats {\n      acSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n      totalSubmissionNum {\n        difficulty\n        count\n        submissions\n      }\n    }\n  }\n}\n    ",
                variables: {"username": `${username}`}
            })
             const requestOptions={
                method : "POST",
                body : graphql,
                headers : myHeaders,
                redirect:"follow"
            };


            const response = await fetch(proxyUrl+targetUrl,requestOptions);

            if(!response.ok){
                throw new Error("Unable to fetch the User Details");
            }
            const parsedData =await response.json();
            console.log("Logging data:-" , parsedData);

            displayUserDara(parsedData);
        }
        catch(error){
            statsContainer.innerHTML = `<p> No data Found</p>`//<p>{error.message}</p>
        }
        finally{
            searchButton.textContent="Search";
            searchButton.disabled=false;
        }
    }


        //use json formatter & validation add console in response in json formatter and validation
    function updateProgress(solved,total,label,circle){
        const preogressDegree=(solved/total)*100;
        circle.style.setProperty("--progress-degree",  ` ${preogressDegree}%`);
        label.textContent=`${solved}/${total}`;
    }

    function displayUserDara(parsedData){
        //questions
        const totalQues= parsedData.data.allQuestionsCount[0].count;
        const totalEasyQues = parsedData.data.allQuestionsCount[1].count;
        const totalMediumQues=parsedData.data.allQuestionsCount[2].count;
        const totalHardQues=parsedData.data.allQuestionsCount[3].count;
        //solved questions
        const solvedTotalQues=parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
        const solvedEasyQues=parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
        const solvedMediumQues=parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
        const solvedHardQues=parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

        updateProgress(solvedEasyQues,totalEasyQues,easyLabel,easyProgressCircle);
        updateProgress(solvedMediumQues,totalMediumQues,mediumLabel,mediumProgressCircle);
        updateProgress(solvedHardQues,totalHardQues,hardLabel,hardProgressCircle);

        //card data 
        const cardsData=[
            {label:"Overall Submissions",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[0].submissions},
            {label:"Overall Easy Submissions",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[1].submissions},
            {label:"Overall Medium Submissions",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[2].submissions},
            {label:"Overall Hard Submissions",value:parsedData.data.matchedUser.submitStats.totalSubmissionNum[3].submissions},
        ];

        console.log("card ka data:-",cardsData);
        cardStatsContainer.innerHTML=cardsData.map(
            //ui in card data
            data =>{
                return `
                    <div class="card">
                    <h3>${data.label}</h3>
                    <p>${data.value}</p>
                    </div>
                `
            }
        ).join("")

    }


    searchButton.addEventListener('click',function(){
        const username=usernameInput.value;
        console.log("loggin username:", username);
        if(validateUsername(username)){
            fetchUserDetails(username);
        }
    })



})