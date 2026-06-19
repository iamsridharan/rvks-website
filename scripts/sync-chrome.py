#!/usr/bin/env python3
"""Sync header (top bar + navbar) and footer from index.html across site pages."""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"

SERVICE_PAGES = {
    "services.html",
    "audit-and-assurance.html",
    "taxation.html",
    "compliance.html",
    "business-services.html",
    "cost-of-quality.html",
    "insolvency.html",
    "bfsi.html",
    "bsc.html",
    "cc.html",
}

TEAM_PAGES = {"rvks-team.html", "r-venkatakrishnan.html", "team.html"}

PAGES = [
    "about-us.html",
    "audit-and-assurance.html",
    "bfsi.html",
    "business-services.html",
    "bsc.html",
    "cc.html",
    # coming-soon.html uses a minimal standalone layout — skip
    "compliance.html",
    "contact-us.html",
    "cost-of-quality.html",
    "government-links.html",
    "insolvency.html",
    "r-venkatakrishnan.html",
    "rvks-team.html",
    "sector.html",
    "services.html",
    "standard template.html",
    "taxation.html",
    "team.html",
]


def extract_block(text: str, start: str, end: str) -> str:
    i = text.index(start)
    j = text.index(end, i) + len(end)
    return text[i:j]


def load_index_parts():
    index = INDEX.read_text(encoding="utf-8")
    top_nav = extract_block(
        index,
        "      <!-- /Top Navigation BOC -->",
        "      <!-- /Top Navigation EOC -->",
    )
    footer = extract_block(
        index,
        '  <footer class="finance-footer footer-dark-style pb-0 yit-footer-morden rvk-premium-footer">',
        "  </footer>",
    )
    return top_nav, footer


def active_for(filename: str) -> str | None:
    if filename == "index.html":
        return "home"
    if filename == "about-us.html":
        return "profile"
    if filename in SERVICE_PAGES:
        return "services"
    if filename == "sector.html":
        return "sector"
    if filename in TEAM_PAGES:
        return "team"
    if filename == "career.php":
        return "career"
    if filename == "government-links.html":
        return "updates"
    if filename == "contact-us.html":
        return "contact"
    return None


def build_navbar(filename: str) -> str:
    active = active_for(filename)
    home_li = (
        '<li class="nav-item active"><a title="Home" class="nav-link" href="#">HOME</a></li>'
        if active == "home"
        else '<li class="nav-item"><a title="Home" class="nav-link" href="index.html">HOME</a></li>'
    )
    profile_li = (
        '<li class="nav-item active"><a title="About Us" class="nav-link" href="about-us.html"> PROFILE</a></li></li>'
        if active == "profile"
        else '<li class="nav-item"><a title="About Us" class="nav-link" href="about-us.html"> PROFILE</a></li></li>'
    )
    services_outer = "nav-item active dropdown" if active == "services" else "nav-item dropdown"
    sector_li = (
        '<li class="nav-item active"><a title="Sector" class="nav-link" href="sector.html">SECTOR</a></li></li>'
        if active == "sector"
        else '<li class="nav-item"><a title="Sector" class="nav-link" href="sector.html">SECTOR</a></li></li>'
    )
    team_li = (
        '<li class="nav-item active"><a title="Team" class="nav-link" href="rvks-team.html">TEAM</a></li>'
        if active == "team"
        else '<li class="nav-item"><a title="Team" class="nav-link" href="rvks-team.html">TEAM</a></li>'
    )
    career_li = (
        '<li class="nav-item active"><a title="Career" class="nav-link" href="career.php">CAREER</a></li></li>'
        if active == "career"
        else '<li class="nav-item"><a title="Career" class="nav-link" href="career.php">CAREER</a></li></li>'
    )
    updates_outer = "nav-item active dropdown" if active == "updates" else "nav-item dropdown"
    contact_li = (
        '<li class="nav-item active"><a title="Contact Us" class="nav-link" href="contact-us.html">CONTACT US</a></li></li>'
        if active == "contact"
        else '<li class="nav-item"><a title="Contact Us" class="nav-link" href="contact-us.html">CONTACT US</a></li></li>'
    )

    return f"""      <nav class="navbar navbar-expand-md navbar-light yit-nav-light-style rvk-premium-navbar pt-20 pb-20 yit-scroll-nav yit-on-scroll-fixed">
        <div class="container">
        <a class="navbar-brand" href="index.html"><img src="images/logo/rvks-header-logo.png" width="300" height="67" alt="R V K S and Associates, Chartered Accountants" data-at2x="images/logo/rvks-header-logo.png"></a>
        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav ml-auto font-weight-medium alt-font yit-upcase-nav yit-mega-menu js-nav-active">

            <!-- /Home RVKS and Associates -->
              {home_li}
              <!-- /Home RVKS and Associates -->
			  
			  <!-- /About RVKS and Associates -->
              {profile_li}
              <!-- /About RVKS and Associates -->
			  
			   
			  
			  <!-- /Services  RVKS and Associates -->
             <li class="{services_outer}">
			 <a title="Services" class="nav-link dropdown-toggle" href="#" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" id="nav-services-dd">SERVICES</a>
                  <div class="dropdown-menu yit-radius-none pt-0 pb-0" aria-labelledby="nav-services-dd">
                    <ul class="yit-seclevel-menu">
                      <li class="nav-item">
                        <a title="Services overview" class="nav-link " href="services.html">Services overview</a>
                      </li>
                      <li class="nav-item">
                        <a title="Audit and Assurance" class="nav-link " href="audit-and-assurance.html" >Audit and Assurance</a>
                      </li>
					  <li class="nav-item">
                        <a title="Taxation" class="nav-link " href="taxation.html" >Taxation</a>
                      </li>
					  <li class="nav-item">
                        <a title="Compliance" class="nav-link " href="compliance.html" >Compliance</a>
                      </li>
					  <li class="nav-item">
                        <a title="Business Facilitation" class="nav-link " href="business-services.html" >Business Facilitation Services</a>
                      </li>
					  <li class="nav-item">
                        <a title="Cost of Quality" class="nav-link " href="cost-of-quality.html" >Cost of Quality</a>
                      </li>
                    </ul>
                  </div>
                </li>
              <!-- /About RVKS and Associates -->

              <!-- /Infrastructure Dropdown BOC -->
                    {sector_li}
                <!-- /Infrastructure Dropdown EOC -->

              <!-- /Team RVKS and Associates -->
            {team_li}
              <!-- /Team RVKS and Associates -->
			  
			  <!-- /About RVKS and Associates -->
              {career_li}
              <!-- /About RVKS and Associates -->

             
			  <!-- /Services  RVKS and Associates -->
             <li class="{updates_outer}">
			 <a title="Updates" class="nav-link dropdown-toggle" href="#" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" id="nav-updates-dd">UPDATES</a>
                  <div class="dropdown-menu yit-radius-none pt-0 pb-0" aria-labelledby="nav-updates-dd">
                    <ul class="yit-seclevel-menu">
                      <li class="nav-item">
                        <a title="Blog" class="nav-link " href="https://rvks.in/blogs/" >Blog</a>
                      </li>
					  <li class="nav-item">
                        <a title="Case Laws" class="nav-link " href="https://rvks.in/blogs/category/case-laws/" >Case Laws</a>
                      </li>
					  <li class="nav-item">
                        <a title="Circulars" class="nav-link " href="https://rvks.in/blogs/category/circulars/" >Circulars</a>
                      </li>
					  <li class="nav-item">
                        <a title="Notifications" class="nav-link " href="https://rvks.in/blogs/category/notifications/" >Notifications</a>
                      </li>
                      <li class="nav-item">
                        <a title="Government Links" class="nav-link " href="government-links.html" >Government Links</a>
                      </li>
                    </ul>
                  </div>
                </li>
              <!-- /About RVKS and Associates -->
			  
			  <!-- /Contact RVKS and Associates -->
              {contact_li}
              <!-- /Contact RVKS and Associates -->
          </ul>      
        </div>
        </div>
      </nav>"""


def replace_top_nav(content: str, top_nav: str) -> str:
    pattern = re.compile(
        r"\s*<!-- /Top Navigation BOC -->.*?<!-- /Top Navigation EOC -->",
        re.DOTALL,
    )
    if pattern.search(content):
        return pattern.sub("\n" + top_nav.strip(), content, count=1)
    pattern2 = re.compile(
        r"\s*<div class=\"yit-top-nav rvk-premium-topbar[^\"]*\"[^>]*>.*?"
        r"</div>\s*</div>\s*</div>\s*</div>",
        re.DOTALL,
    )
    if pattern2.search(content):
        return pattern2.sub("\n" + top_nav.strip(), content, count=1)
    raise ValueError("Top nav block not found")


def replace_navbar(content: str, navbar: str) -> str:
    pattern = re.compile(
        r"\s*<nav class=\"navbar navbar-expand-md navbar-light yit-nav-light-style rvk-premium-navbar.*?</nav>",
        re.DOTALL,
    )
    if pattern.search(content):
        return pattern.sub("\n" + navbar.strip(), content, count=1)
    pattern2 = re.compile(
        r"\s*<nav class=\"navbar navbar-expand-md navbar-light yit-nav-light-style pt-20.*?</nav>",
        re.DOTALL,
    )
    if pattern2.search(content):
        return pattern2.sub("\n" + navbar.strip(), content, count=1)
    raise ValueError("Navbar block not found")


def replace_footer(content: str, footer: str) -> str:
    pattern = re.compile(
        r"\s*<footer class=\"finance-footer footer-dark-style pb-0 yit-footer-morden rvk-premium-footer\">.*?</footer>",
        re.DOTALL,
    )
    if not pattern.search(content):
        raise ValueError("Footer block not found")
    return pattern.sub("\n" + footer.strip(), content, count=1)


def normalize_header_tag(content: str) -> str:
    return re.sub(
        r"<header class=\"webp-header rvk-premium-chrome\s*\">",
        '<header class="webp-header rvk-premium-chrome">',
        content,
    )


def sync_page(path: Path, top_nav: str, footer: str) -> None:
    content = path.read_text(encoding="utf-8")
    navbar = build_navbar(path.name)
    content = normalize_header_tag(content)
    content = replace_top_nav(content, top_nav)
    content = replace_navbar(content, navbar)
    content = replace_footer(content, footer)
    path.write_text(content, encoding="utf-8")
    print(f"Updated {path.name}")


def main():
    top_nav, footer = load_index_parts()
    for name in PAGES:
        sync_page(ROOT / name, top_nav, footer)
    print("Done.")


if __name__ == "__main__":
    main()
