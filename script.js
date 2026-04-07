 // Data for each tab
  const eduData = {
    recommendations: [
      {
        title: "Best Insurance for High-Risk Drivers",
        date: "March 2024",
        desc: "Comprehensive guide to finding affordable insurance if you have traffic violations or accidents."
      },
      {
        title: "Top Discounts That Actually Save Money",
        date: "February 2024",
        desc: "Discover the insurance discounts you might be missing and how much you could save."
      },
      {
        title: "State Farm vs Allstate: Which is Best?",
        date: "January 2024",
        desc: "Detailed comparison of coverage options, rates, and customer service."
      }
    ],
    guides: [
           {
        title: "Beginner's Guide to Car Insurance",
        date: "",
        desc: "Learn the basics of auto insurance coverage types and what each one covers."
      },
      {
        title: "How to Get a Lower Insurance Quote",
        date: "",
        desc: "Practical tips to reduce your premiums without sacrificing coverage."
      },
      {
        title: "Understanding Your Insurance Policy",
        date: "",
        desc: "Break down the confusing terms and fine print in your policy document."
      }
    ],
    research: [
          {
        title: "National Car Insurance Cost Study 2024",
        date: "",
        desc: "Average rates by state, age group, and coverage type."
      },
      {
        title: "Customer Satisfaction Survey Results",
        date: "",
        desc: "See how top insurers rank in customer service and claims handling."
      },
      {
        title: "Impact of Driving Records on Insurance Rates",
        date: "",
        desc: "Data-driven analysis of how violations affect your premiums."
      }
    ]
  };

  const eduContent = document.getElementById("eduContent");
  const tabs = document.querySelectorAll("#eduTabs .nav-link-b");

  // Function to render data
  function renderTab(tab) {
    eduContent.innerHTML = ""; // clear previous content
    eduData[tab].forEach(item => {
      const card = document.createElement("div");
      card.className = "edu-card";
      card.innerHTML = `
        <h3>${item.title}</h3>
        <span>${item.date}</span>
        <p>${item.desc}</p>
      `;
      eduContent.appendChild(card);
    });
  }

  // Initial render
  renderTab("recommendations");

  // Tab click event
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderTab(tab.getAttribute("data-tab"));
    });
  });