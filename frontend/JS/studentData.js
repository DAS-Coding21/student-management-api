const getAllStudentDetails = async() =>{
    const response = await fetch("http://localhost:3000/students/",{
        method: "GET" 
    });

    const result = await response.json();
    console.log(result);
}

getAllStudentDetails();