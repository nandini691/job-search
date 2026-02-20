const jobs = [
    {title:"Frontend Developer", company:"Tech Solutions", category:"IT", description:"Develop responsive websites using HTML, CSS, and JavaScript."},
    {title:"Backend Developer", company:"Innovate Ltd", category:"IT", description:"Build APIs and manage server-side logic."},
    {title:"Digital Marketing Executive", company:"MarketPro", category:"Marketing", description:"Handle SEO and online campaigns."},
    {title:"Financial Analyst", company:"FinanceHub", category:"Finance", description:"Analyze financial reports and market trends."},
    {title:"HR Manager", company:"PeopleFirst", category:"HR", description:"Manage recruitment and employee relations."},
    {title:"Software Tester", company:"CodeWorks", category:"IT", description:"Test applications and find bugs."},
    {title:"SEO Specialist", company:"BrandBoost", category:"Marketing", description:"Optimize websites for search engines."},
    {title:"UI/UX Designer", company:"Creative Minds", category:"IT", description:"Design user-friendly interfaces."},
    {title:"Accountant", company:"MoneyCare Pvt Ltd", category:"Finance", description:"Manage accounts and financial records."},
    {title:"Recruitment Executive", company:"HireFast", category:"HR", description:"Screen candidates and conduct interviews."}
];

function displayJobs(filteredJobs){
    const container = document.getElementById("jobContainer");
    container.innerHTML="";
    
    if(filteredJobs.length === 0){
        container.innerHTML="<h2 style='text-align:center;'>No Jobs Found</h2>";
        return;
    }

    filteredJobs.forEach((job,index)=>{
        container.innerHTML += `
        <div class="job-card">
            <div class="job-title">${job.title}</div>
            <div class="company">${job.company}</div>
            <div class="category">${job.category}</div>
            <button onclick="openModal(${index})">View Details</button>
        </div>
        `;
    });
}

function searchJobs(){
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const selectedCategory = document.getElementById("categoryFilter").value;

    const filtered = jobs.filter(job=>{
        const matchText = job.title.toLowerCase().includes(searchText) ||
                          job.company.toLowerCase().includes(searchText);

        const matchCategory = selectedCategory === "All" || job.category === selectedCategory;

        return matchText && matchCategory;
    });

    displayJobs(filtered);
}

function openModal(index){
    const job = jobs[index];
    document.getElementById("modalTitle").innerText = job.title;
    document.getElementById("modalCompany").innerText = "Company: " + job.company;
    document.getElementById("modalCategory").innerText = "Category: " + job.category;
    document.getElementById("modalDescription").innerText = job.description;
    document.getElementById("jobModal").style.display = "flex";
}

function closeModal(){
    document.getElementById("jobModal").style.display = "none";
}

function applyJob(){
    alert("Application Submitted Successfully!");
    closeModal();
}

displayJobs(jobs);
