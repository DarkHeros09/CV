package utils

import (
	"os"

	"cv-website/model"
)

// InlineCSS reads the UnoCSS-generated stylesheet so it can be inlined into
// the <head> at render time, eliminating a render-blocking stylesheet request.
func InlineCSS() string {
	b, err := os.ReadFile("assets/css/input.css")
	if err != nil {
		return ""
	}
	return string(b)
}

var CVData = model.PageData{
	Profile: model.Profile{
		Name:     "Mohammed Najib Benghuzzi",
		Title:    "IT Engineer | RHCSA | Flutter & Go Developer (Self-Taught)",
		Company:  "Almadar Aljadid",
		Location: "Benghazi, Libya",
		Bio:      `Self-taught developer and IT engineer with a passion for building clean, maintainable software. RHCSA certified with hands-on experience in Linux system administration, containerization, and full-stack development. Working in IT Technical Support at Almadar Aljadid has not stopped me from continuously learning and building with modern technologies from Flutter and Golang to Docker, Kubernetes, and beyond.`,
		Photo:    "assets/images/mnb.webp",
		Links: []model.Link{
			{Label: "Email", URL: "mailto:mnbenghuzzi@gmail.com"},
			{Label: "Phone", URL: "tel:0925566287"},
			{Label: "SMS", URL: "sms:0925566287"},
		},
	},

	Experience: []model.Experience{
		{
			Company: "Almadar Aljadid",
			Role:    "IT Technical Support",
			Start:   "Present",
			End:     "",
			Highlights: []string{
				"Provide IT infrastructure and technical support across the organization",
				"Manage and troubleshoot Active Directory, MDT deployments, Linux-based systems, and network services",
				"Support end-users and maintain IT operations for critical business functions",
			},
		},
		{
			Company: "Independent",
			Role:    "Side Projects & Self-Initiated Work",
			Start:   "",
			End:     "",
			Highlights: []string{
				"Linux server system administrator, enforcing strong security policies",
				"Hosting internal and external websites, ensuring availability and performance",
				"Develop mobile applications, bridging IT operations with software engineering",
			},
		},
	},

	Skills: []model.SkillGroup{
		{
			Category: "Infrastructure & DevOps",
			Items:    []string{"Linux", "Docker", "Kubernetes", "Virtualization", "IoT"},
		},
		{
			Category: "Languages & Frameworks",
			Items:    []string{"Flutter", "Golang", "PowerShell", "Bash", "Frontend Development", "Backend Development", "Mobile Development"},
		},
		{
			Category: "Databases & Data",
			Items:    []string{"PostgreSQL", "Firebase", "DBML", "SQL"},
		},
		{
			Category: "Practices & Tools",
			Items:    []string{"Clean Architecture", "TDD", "CI/CD", "Git", "GitHub", "Cloud Storage"},
		},
		{
			Category: "Design",
			Items:    []string{"Figma"},
		},
		{
			Category: "Traits",
			Items:    []string{"Problem Solver", "Quick Learner", "Embraces Challenges"},
		},
	},

	Education: []model.Education{
		{
			Institution: "Red Hat, Inc.",
			Degree:      "Red Hat Certified System Administrator (RHCSA)",
			Year:        "2019",
			Image:       "assets/images/redhat_cert.webp",
			ImageFull:   "assets/images/redhat_cert-full.webp",
			VerifyURL:   "https://rhtapps.redhat.com/verify?certId=190-192-609",
		},
		{
			Institution: "Huawei Technologies",
			Degree:      "NFVI Technology and Administration Training",
			Year:        "",
			Image:       "assets/images/huawei_nfvi_training.webp",
			ImageFull:   "assets/images/huawei_nfvi_training-full.webp",
			VerifyURL:   "",
		},
		{
			Institution: "AXELOS / PeopleCert",
			Degree:      "ITIL 4 Foundation — Scored 100%",
			Year:        "",
			Image:       "assets/images/itilv4_score.webp",
			ImageFull:   "assets/images/itilv4_score-full.webp",
			VerifyURL:   "",
		},
	},
}
