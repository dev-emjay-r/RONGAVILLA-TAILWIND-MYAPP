const tabs = document.querySelectorAll('.eventTab');
const tabContents = document.querySelectorAll('.eventItem');
tabs.forEach((tab)=>{ //
    tab.addEventListener("click",()=>{ //
        //clear active classes
        clearActiveTabs();
        clearActiveContents();
        
        //select tab content
        const tabID = tab.id;
        const detail = document.querySelector(`#${tabID}-detail`); //

        //set class to active
        tab.classList.add("active");
        if(detail) {
            detail.classList.add("active");
        }
        
        
    })
})

function clearActiveTabs() {
    tabs.forEach((tab)=>{
        tab.classList.remove("active");
    })
}
function clearActiveContents() {
    tabContents.forEach((contents)=>{
        contents.classList.remove("active");
    })
}