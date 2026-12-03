import os
import re
import json
import shared_components

ROOT = os.path.dirname(os.path.abspath(__file__))

# -------------------------------------------------------------
# SHARED MARKUP BLOCKS (Imported from shared_components.py)
# -------------------------------------------------------------
SHARED_NAV = shared_components.get_shared_nav()
SHARED_CONTROLS = shared_components.get_shared_controls()
SHARED_HEADER = shared_components.get_shared_header()
SHARED_MODAL = shared_components.get_shared_modal()
SHARED_FOOTER = shared_components.get_shared_footer()

def build_home():
    print("Building index.html (Home)...")
    
    # 2. Selected Work
    selected_work_html = """        <section id="work" class="section-wrap" data-section="projects">
          <div id="projects" class="anchor-target"></div>
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="proj-crossbar" data-layer="3" data-section="compute"></span>Selected Work</h2>
            <p class="section-desc">Production multi-agent enterprise systems, high-throughput signal pipelines, and low-level bytecode execution engines.</p>
          </div>

          <div class="editorial-project-list">
            <a href="siris.html" class="editorial-project-row" aria-label="SIRIS: Production Multi-Agent RAG Assistant case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-siris" data-layer="1" data-section="compute" data-date="2026"></span>
                <h3 class="editorial-project-title">SIRIS: Production Multi-Agent RAG Assistant</h3>
                <p class="editorial-project-outcome">Production intent router and multi-agent system automating enterprise governance workflows with user-delegated Microsoft Entra ID scoping.</p>
              </div>
              <div class="editorial-project-media">
                <svg class="siris-thumb-svg" viewBox="0 0 560 350" width="560" height="350" role="img" aria-label="SIRIS two-level hub-and-spoke architecture diagram">
                  <rect x="0.5" y="0.5" width="559" height="349" fill="var(--bg-surface)" stroke="var(--border-hairline)" />
                  <text x="20" y="28" fill="var(--accent-work)" font-family="var(--font-mono)" font-size="11" font-weight="700">SIRIS / TWO-LEVEL HUB-AND-SPOKE TOPOLOGY</text>
                  <line x1="0" y1="42" x2="560" y2="42" stroke="var(--border-hairline)" />

                  <rect x="20" y="58" width="240" height="44" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
                  <text x="34" y="77" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11" font-weight="700">1. User Query</text>
                  <text x="34" y="93" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Governance / ARB intent</text>

                  <line x1="260" y1="80" x2="300" y2="80" stroke="var(--border-hairline-strong)" />

                  <rect x="300" y="58" width="240" height="44" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
                  <text x="314" y="77" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11" font-weight="700">2. Entra ID Scope</text>
                  <text x="314" y="93" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">User.Delegated (0 new perms)</text>

                  <line x1="280" y1="102" x2="280" y2="122" stroke="var(--border-hairline-strong)" />

                  <rect x="130" y="122" width="300" height="46" fill="var(--bg-canvas)" stroke="var(--accent-work)" />
                  <text x="280" y="142" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="12" font-weight="700" text-anchor="middle">ARB Intent Router (Hub)</text>
                  <text x="280" y="158" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10" text-anchor="middle">Parser only · 0 knowledge sources</text>

                  <line x1="280" y1="168" x2="280" y2="188" stroke="var(--border-hairline-strong)" />
                  <line x1="65" y1="188" x2="495" y2="188" stroke="var(--border-hairline-strong)" />
                  <line x1="65" y1="188" x2="65" y2="202" stroke="var(--border-hairline-strong)" />
                  <line x1="208" y1="188" x2="208" y2="202" stroke="var(--border-hairline-strong)" />
                  <line x1="352" y1="188" x2="352" y2="202" stroke="var(--border-hairline-strong)" />
                  <line x1="495" y1="188" x2="495" y2="202" stroke="var(--border-hairline-strong)" />

                  <rect x="20" y="202" width="168" height="36" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
                  <text x="104" y="224" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10" text-anchor="middle">Standards / Principles</text>

                  <rect x="196" y="202" width="168" height="36" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
                  <text x="280" y="224" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10" text-anchor="middle">Exceptions / PtBs</text>

                  <rect x="372" y="202" width="168" height="36" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
                  <text x="456" y="224" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="10" text-anchor="middle">Roadmaps / PPDs</text>

                  <rect x="20" y="258" width="520" height="68" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
                  <text x="34" y="280" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11" font-weight="700">6 Isolated SharePoint Repositories</text>
                  <text x="34" y="298" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">No blended index · Strict RBAC boundary per user</text>
                  <text x="34" y="314" fill="var(--accent-work)" font-family="var(--font-mono)" font-size="10">165+ eval cases · 20/20 compliance verified</text>
                </svg>
              </div>
            </a>

            <a href="stackscope.html" class="editorial-project-row" aria-label="StackScope: C0 Bytecode Virtual Machine & Visualizer case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-stackscope" data-layer="3" data-section="compute" data-date="2024"></span>
                <h3 class="editorial-project-title">StackScope: C0 Bytecode Virtual Machine &amp; Visualizer</h3>
                <p class="editorial-project-outcome">ANSI C99 virtual machine executing C0 bytecode across 45 opcodes with 96% core coverage and interactive step-debugging.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/stackscope_visualizer.webp" alt="StackScope bytecode runtime visualizer interface" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="mindmesh.html" class="editorial-project-row" aria-label="MindMesh: EEG Emotion Decoding Pipeline case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-mindmesh" data-layer="2" data-section="compute" data-date="2024"></span>
                <h3 class="editorial-project-title">MindMesh: EEG Emotion Decoding Pipeline</h3>
                <p class="editorial-project-outcome">End-to-end machine learning pipeline decoding 27 fine-grained emotions from EEG signals across 88 subjects and 11,000+ trials at 30.83% Top-1 (8x chance).</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/mindmesh_manifold.webp" alt="MindMesh high-dimensional EEG manifold geometry visualization" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>

            <a href="lumina.html" class="editorial-project-row" aria-label="Lumina: Real-Time Presentation Coaching HUD case study">
              <div class="editorial-project-main">
                <span class="neural-anchor" data-node-id="proj-lumina" data-layer="4" data-section="compute" data-date="2024"></span>
                <h3 class="editorial-project-title">Lumina: Real-Time Presentation Coaching HUD</h3>
                <p class="editorial-project-outcome">Real-time computer vision pipeline tracking 468 3D facial landmarks and 33 skeletal points at 30 FPS with sub-15ms latency for presenter feedback.</p>
              </div>
              <div class="editorial-project-media">
                <img src="assets/images/lumina_preview.webp" alt="Lumina facial landmark mesh and presenter coaching HUD interface" class="editorial-project-thumb" width="480" height="300" loading="eager">
              </div>
            </a>
          </div>
        </section>"""

    # 3. Compact Experience List (Org first, reverse-chronological by start date, 1-line desc)
    compact_exp_html = """        <section id="experience" class="section-wrap" data-section="experience">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="exp-crossbar" data-layer="1" data-section="executive"></span>Experience</h2>
            <p class="section-desc">Enterprise software engineering and academic machine learning research appointments.</p>
          </div>

          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-hermes" data-layer="1" data-section="executive" data-date="May 2026 – Aug 2026"></span>Federated Hermes, Pittsburgh, PA</div>
                <div class="compact-exp-dates">May 2026 – Aug 2026</div>
              </div>
              <div class="compact-exp-role-sub">Software Developer Intern, Enterprise Architecture</div>
              <p class="compact-exp-line">Built SIRIS, a production multi-agent RAG assistant with identity-scoped retrieval and zero net-new permissions.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">IDiA Lab, Precision Medicine (PI: Dr. Pallavi Tiwari), Madison, WI</div>
                <div class="compact-exp-dates">Jan 2026 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Undergraduate ML Researcher</div>
              <p class="compact-exp-line">Developing deep-learning MRI stroke-lesion segmentation pipelines benchmarking nnU-Net v2, SwinUNETR, and SAM on CHTC.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-wiscurds" data-layer="2" data-section="compute" data-date="Jan 2026 – Present"></span>WISCURDS (Advisor: Dr. Adam Ross Nelson), Madison, WI</div>
                <div class="compact-exp-dates">Jan 2026 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Chief Data Manager &amp; Principal Architect</div>
              <p class="compact-exp-line">Architected automated cleansing, NaN audit, and inventory pipelines across 133,000+ survey data cells.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="exp-aepo" data-layer="2" data-section="executive" data-date="Sep 2025 – Present"></span>AEPO Lab, Waisman Center (PI: Dr. Bobby Gibbs), Madison, WI</div>
                <div class="compact-exp-dates">Sep 2025 – Present</div>
              </div>
              <div class="compact-exp-role-sub">Undergraduate ML Researcher</div>
              <p class="compact-exp-line">Built an asyncio dual-pipeline speech-masking engine in BubbleMixer raising synthesis throughput 8x to 12 files/s.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">Farm 2 Facts (Advisor: Dr. Morales), Madison, WI</div>
                <div class="compact-exp-dates">Sep 2024 – May 2025</div>
              </div>
              <div class="compact-exp-role-sub">Research Software Engineer</div>
              <p class="compact-exp-line">Developed Rails backend infrastructure and Wisconsin Mesonet REST APIs for 100+ specialty crop farmers across 5 states.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head">Federated Hermes, Pittsburgh, PA</div>
                <div class="compact-exp-dates">May 2023 – Aug 2025</div>
              </div>
              <div class="compact-exp-role-sub">Shadow Software Developer</div>
              <p class="compact-exp-line">Built Python FX carry-trade simulators and LSTM equity-forecasting prototypes in TensorFlow/Keras.</p>
            </div>
          </div>

          <div class="full-exp-link-row">
            <a href="experience.html" class="full-exp-link">Full experience</a>
          </div>
        </section>"""

    # 4. Education + Leadership
    education_html = """        <section id="education" class="section-wrap" data-section="education">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="edu-crossbar" data-layer="2" data-section="associative"></span>Education</h2>
          </div>

          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-uw" data-layer="2" data-section="associative" data-date="Aug 2025 – May 2028"></span>University of Wisconsin–Madison</div>
                <div class="compact-exp-dates">Aug 2025 – May 2028</div>
              </div>
              <div class="compact-exp-role-sub">B.S. Computer Science, B.S. Statistics, Madison, WI</div>
              <p class="compact-exp-line" style="margin-top: 0.35rem;"><strong>Minors/Certificates:</strong> Mathematics, Data Science</p>
              <p class="compact-exp-line" style="margin-top: 0.25rem;"><strong>Relevant Coursework:</strong> Data Structures &amp; Algorithms, Intro to Artificial Intelligence, Data Management for Data Science, Data Science Modeling I &amp; II, Theory of Probability, Discrete Mathematics, Multivariable Calculus &amp; Linear Algebra, R for Statistics I &amp; II, Computer Architecture &amp; Computer Engineering, CMU 15-122, CMU 15-112.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-cmu" data-layer="2" data-section="associative" data-date="May 2024 – Aug 2024"></span>Carnegie Mellon University</div>
                <div class="compact-exp-dates">May 2024 – Aug 2024</div>
              </div>
              <div class="compact-exp-role-sub">School of Computer Science Pre-College Program (non-degree), Pittsburgh, PA</div>
              <p class="compact-exp-line" style="margin-top: 0.35rem;">15-122: Principles of Imperative Computation, covering contracts, data structures, and algorithm analysis in C0 and C.</p>
            </div>

            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="edu-sf" data-layer="2" data-section="associative" data-date="2021 – 2025"></span>South Fayette Township High School</div>
                <div class="compact-exp-dates">2021 – 2025</div>
              </div>
              <div class="compact-exp-role-sub">High School Diploma</div>
            </div>
          </div>
        </section>

        <section id="leadership" class="section-wrap" data-section="education">
          <div class="section-header">
            <h2 class="section-title">Leadership</h2>
          </div>
          <div class="compact-exp-list">
            <div class="compact-exp-item">
              <div class="compact-exp-header">
                <div class="compact-exp-org-head"><span class="neural-anchor" data-node-id="proj-eaglescout" data-layer="4" data-section="associative" data-date="May 2020 – Feb 2025"></span>Boy Scouts of America — Eagle Scout</div>
                <div class="compact-exp-dates">May 2020 – Feb 2025</div>
              </div>
              <p class="compact-exp-line" style="margin-top: 0.35rem;">Led 11-person team across 165 hours constructing 10 wildlife rehabilitation shelters for the Humane Animal Rescue of Pittsburgh. <a href="eagle.html">Read project case study</a></p>
            </div>
          </div>
        </section>"""

    # 5. Skills Section (Zero kickers, plain grouped lists + simple cert list)
    skills_html = """        <!-- ================================================================
             SECTION: TECHNICAL SKILLS & CERTIFICATIONS
             ================================================================ -->
        <section id="skills" class="section-wrap" data-section="skills">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="skills-crossbar" data-layer="4" data-section="skills"></span>Technical Skills &amp; Certifications</h2>
          </div>

          <div class="skills-simple-container">
            <!-- Left: Plain Grouped Skills from Resume -->
            <div class="skills-plain-col">
              <h3 class="skills-col-title">Technical Skills</h3>
              
              <div class="skills-plain-group">
                <span class="skills-group-label">Languages:</span>
                <span class="skills-group-items">Python, Java, C/C++, SQL, NoSQL, JavaScript/TypeScript, R, Ruby, HTML/CSS</span>
              </div>

              <div class="skills-plain-group">
                <span class="skills-group-label">Frameworks &amp; Libraries:</span>
                <span class="skills-group-items">TensorFlow, Keras, PyTorch, Scikit-learn, Pandas, NumPy, OpenCV, MediaPipe, React, Node.js</span>
              </div>

              <div class="skills-plain-group">
                <span class="skills-group-label">Cloud &amp; Data:</span>
                <span class="skills-group-items">Azure, Azure OpenAI, Databricks, Power BI, Power Automate, MongoDB, MySQL</span>
              </div>

              <div class="skills-plain-group">
                <span class="skills-group-label">Dev Tools:</span>
                <span class="skills-group-items">Git, GitHub Actions, pytest, REST APIs, Microsoft Graph API, Copilot Studio</span>
              </div>
            </div>

            <!-- Right: Certifications Short List -->
            <div class="certs-plain-col">
              <h3 class="skills-col-title">Licenses &amp; Certifications</h3>
              <ul class="certs-simple-list">
                <li class="cert-simple-item">
                  <span class="cert-name">GCP – Social and Behavioral Research Best Practices for Clinical Research</span>
                  <span class="cert-meta">CITI Program, Sep 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">AI Literacy</span>
                  <span class="cert-meta">IBM, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">Digital Transformation with Google Cloud</span>
                  <span class="cert-meta">Google, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">Cybersecurity Fundamentals</span>
                  <span class="cert-meta">IBM, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">Enterprise Design Thinking Practitioner</span>
                  <span class="cert-meta">IBM, Feb 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">UW Internet/Records-Based Research Certificate</span>
                  <span class="cert-meta">CITI Program, Jan 2026</span>
                </li>
                <li class="cert-simple-item">
                  <span class="cert-name">UW Human Subjects Protections Research Certificate</span>
                  <span class="cert-meta">CITI Program, Jan 2026</span>
                </li>
              </ul>
            </div>
          </div>
        </section>"""

    # 6. Writing Teaser (Plain list of top 3 entries, zero cards, zero kickers)
    writing_teaser_html = """<!-- ================================================================
             SECTION: WRITING TEASER (MATCHING WRITING HUB ROW COMPONENT)
             ================================================================ -->
        <section id="writing" class="section-wrap" data-section="writing">
          <div class="section-header">
            <h2 class="section-title"><span class="neural-anchor" data-node-id="writing-crossbar" data-layer="5" data-section="limbic"></span>The Languages That Don't Compile</h2>
            <p class="section-desc">Not everything worth reading compiles. A running journal of what's stuck with me over the years, and why it still matters when everything else is a scroll.</p>
          </div>

          <div class="writing-stream">
          <article class="writing-row">
            <div class="writing-col-meta" style="white-space: nowrap;">
              <span>01</span>
              <span>, </span>
              <span>May 2025</span>
              <span>, </span>
              <span>9.5/10</span>
            </div>

            <div class="writing-col-title">
              <h2 class="writing-book-title">Frankenstein</h2>
              <div class="writing-book-author">by Mary Shelley</div>
              <p class="writing-verdict">&ldquo;Similar ambitions can diverge at the precipice of ethical awareness, distinguishing pursuits led by compassionate moderation from those corrupted by destructive isolation.&rdquo;</p>
              <div class="writing-verdict-author">&mdash; me, May 2025</div>
            </div>

            <div class="writing-col-content">
              <div class="writing-passage">
                The Enlightenment's rationalist exaltation of scientific triumphalism, characterized by a rampant objectification of nature and a pathological rejection of the metaphysical, imposed a dogmatic intellectual hegemony that systematically alienated the profound depths of human vulnerability. Shelley employs the foils of Victor Frankenstein and Henry Clerval to highlight the dichotomy between an unrestrained ambition, one that undermines humanity, and an ethically rooted pursuit, one that harmonizes with it.
              </div>
              <a href="writing/frankenstein/" class="writing-read-link">Read reflection</a>
            </div>
          </article>
          <article class="writing-row">
            <div class="writing-col-meta" style="white-space: nowrap;">
              <span>02</span>
              <span>, </span>
              <span>Feb 2024</span>
              <span>, </span>
              <span>9.5/10</span>
            </div>

            <div class="writing-col-title">
              <h2 class="writing-book-title">Advice to Youth</h2>
              <div class="writing-book-author">by Mark Twain</div>
              <p class="writing-verdict">&ldquo;The unquestioning, naive acceptance of advice from authority figures promotes conformity over genuine individual growth, impeding the creation of a unique perspective paramount for adaptation and innovation.&rdquo;</p>
              <div class="writing-verdict-author">&mdash; me, Feb 2024</div>
            </div>

            <div class="writing-col-content">
              <div class="writing-passage">
                In his celebrated 1882 satirical address, Mark Twain dismantles the pious didacticism of Victorian parenting and moral instruction. Addressing a young audience, Twain subverts conventional moral cliches with blistering wit, urging young people to think independently rather than inherit prefabricated opinions. Genuine character and lasting intellectual growth stem not from copying authority, but from developing the courage to think for oneself.
              </div>
              <a href="writing/mark-twain-advice-to-youth/" class="writing-read-link">Read reflection</a>
            </div>
          </article>
          <article class="writing-row">
            <div class="writing-col-meta" style="white-space: nowrap;">
              <span>03</span>
              <span>, </span>
              <span>Dec 2023</span>
              <span>, </span>
              <span>9.5/10</span>
            </div>

            <div class="writing-col-title">
              <h2 class="writing-book-title">Self-Reliance &amp; Nature</h2>
              <div class="writing-book-author">by Ralph Waldo Emerson</div>
              <p class="writing-verdict">&ldquo;Most of the problems we encounter are not caused by external forces, but derived from our own self-doubt; we cast shadows over our talents, hampering our drive toward success.&rdquo;</p>
              <div class="writing-verdict-author">&mdash; me, Dec 2023</div>
            </div>

            <div class="writing-col-content">
              <div class="writing-passage">
                Ralph Waldo Emerson's foundational essays champion the transcendentalist philosophy of radical individualism, intellectual self-reliance, and deep spiritual attunement with nature, urging humanity to reject social conformity, dogma, and materialistic distraction. His aphorism that most shadows are caused by standing in one's own sunshine contends that obstacles stem primarily from internal self-doubt rather than circumstance.
              </div>
              <a href="writing/emerson-nature/" class="writing-read-link">Read reflection</a>
            </div>
          </article>
          </div>

          <div class="all-reflections-row" style="margin-top: var(--space-8);">
            <a href="writing.html" class="all-reflections-link">All reflections (19)</a>
          </div>
        </section>"""

    # 7. Contact Section (Compact footer-style block with copy button)
    contact_html = """        <section id="contact" class="section-wrap contact-compact" data-section="contact">
          <div class="section-header">
            <h2 class="section-title">Contact</h2>
          </div>
          <div class="editorial-contact-block">
            <div class="contact-primary-row">
              <a href="mailto:kithany@wisc.edu" class="contact-email-primary">kithany@wisc.edu</a>
              <button type="button" class="header-btn" id="copy-email-btn">Copy</button>
            </div>
            <div class="contact-secondary-row">
              <a href="https://github.com/dhruvkithany" target="_blank" rel="noopener noreferrer">GitHub</a>
              <span class="meta-sep" aria-hidden="true"></span>
              <a href="https://linkedin.com/in/dhruvkithany" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <span class="meta-sep" aria-hidden="true"></span>
              <a href="experience.html">Experience</a>
            </div>
          </div>
        </section>"""

    # Assemble full index.html
    index_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dhruv Kithany | Systems &amp; Machine Learning Engineering</title>
  <meta name="description" content="Dhruv Kithany is an Undergraduate Researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and machine learning architectures.">
  <link rel="canonical" href="https://dhruvkithany.github.io/">
  <meta name="google-site-verification" content="XK1Ypde_E5ZogSsab9QMcDoPSKI1UI7Negfcgg0lu3Y">

  <!-- Structured Data: Google Schema.org Person Graph -->
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dhruv Kithany",
    "url": "https://dhruvkithany.github.io/",
    "sameAs": [
      "https://www.linkedin.com/in/dhruvkithany",
      "https://github.com/dhruvkithany"
    ],
    "jobTitle": "Undergraduate Researcher & Machine Learning Engineer",
    "worksFor": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison",
      "url": "https://www.wisc.edu"
    }},
    "alumniOf": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison"
    }},
    "knowsAbout": [
      "Machine Learning",
      "Multi-Agent Systems",
      "Retrieval-Augmented Generation",
      "Neural Signal Processing",
      "Low-Level Systems",
      "C/C++",
      "Python"
    ]
  }}
  </script>

  <!-- Open Graph / Twitter -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="Dhruv Kithany | Systems &amp; Machine Learning Engineering">
  <meta property="og:description" content="Dhruv Kithany is an Undergraduate Researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and machine learning architectures.">
  <meta property="og:url" content="https://dhruvkithany.github.io/">
  <meta property="og:image" content="https://dhruvkithany.github.io/assets/images/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Dhruv Kithany | Systems &amp; Machine Learning Engineering">
  <meta name="twitter:description" content="Dhruv Kithany is an Undergraduate Researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and machine learning architectures.">
  <meta name="twitter:image" content="https://dhruvkithany.github.io/assets/images/og-image.png">

  <!-- Typography & Assets -->
{shared_components.get_shared_head_assets()}
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2246%22 fill=%22%23070709%22 stroke=%22%23F4F3EF%22 stroke-width=%228%22/><text y=%2258%22 x=%2250%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-weight=%22700%22 font-size=%2246%22 fill=%22%23F4F3EF%22>D</text></svg>">
</head>
<body class="theme-dark">
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Fixed Interactive Neural Spine Canvas -->
  <canvas id="neural-canvas" class="neural-spine-canvas" aria-hidden="true"></canvas>

{SHARED_HEADER}

  <div class="site-wrapper">
    <div class="open-layout">
      <!-- Left 16% Cerebral Spine Flow Lane on Desktop -->
      <aside class="neural-trunk-lane" aria-hidden="true"></aside>

      <!-- Live Section Readout (Output Layer) - Desktop >=1280px -->
      <nav aria-label="Section readout" id="section-readout" class="section-readout">
        <div class="readout-header" aria-hidden="true">p(section | scroll)</div>
        <div class="readout-rows" role="list">
          <a href="#work" class="readout-row" data-section="work" role="listitem">
            <span class="readout-label">Work</span>
            <span class="readout-bar-track" aria-hidden="true"><span class="readout-bar"></span></span>
            <span class="readout-val" aria-hidden="true">0.00</span>
          </a>
          <a href="#experience" class="readout-row" data-section="experience" role="listitem">
            <span class="readout-label">Exp</span>
            <span class="readout-bar-track" aria-hidden="true"><span class="readout-bar"></span></span>
            <span class="readout-val" aria-hidden="true">0.00</span>
          </a>
          <a href="#education" class="readout-row" data-section="education" role="listitem">
            <span class="readout-label">Edu</span>
            <span class="readout-bar-track" aria-hidden="true"><span class="readout-bar"></span></span>
            <span class="readout-val" aria-hidden="true">0.00</span>
          </a>
          <a href="#writing" class="readout-row" data-section="writing" role="listitem">
            <span class="readout-label">Writing</span>
            <span class="readout-bar-track" aria-hidden="true"><span class="readout-bar"></span></span>
            <span class="readout-val" aria-hidden="true">0.00</span>
          </a>
          <a href="#contact" class="readout-row" data-section="contact" role="listitem">
            <span class="readout-label">Contact</span>
            <span class="readout-bar-track" aria-hidden="true"><span class="readout-bar"></span></span>
            <span class="readout-val" aria-hidden="true">0.00</span>
          </a>
        </div>
      </nav>

      <!-- Right 84% Editorial Canvas -->
      <main id="main-content" class="editorial-canvas">

        <!-- ================================================================
             HERO SECTION: "I build multi-agent systems and ML pipelines."
             ================================================================ -->
        <section id="hero" class="hero-section">
          <div class="neural-anchor" data-node-id="hero-anchor" data-layer="0" data-section="global"></div>
          
          <h1 class="hero-headline" id="hero-headline">I build multi-agent systems and ML pipelines.</h1>

          <p class="hero-bio" id="hero-summary">Undergraduate researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.</p>

          <div class="hero-cta-group" id="hero-cta-group">
            <a href="siris.html" class="hero-btn hero-btn-primary" id="hero-siris-btn">Read the SIRIS case study</a>
            <a href="experience.html" class="hero-btn hero-btn-secondary" id="hero-resume-btn">Experience</a>
          </div>

          <div class="stat-strip" id="hero-stat-strip">
            <div class="stat-item"><span class="stat-val">165+</span> <span class="stat-lbl">eval cases</span></div>
            <span class="stat-sep" aria-hidden="true"></span>
            <div class="stat-item"><span class="stat-val">6</span> <span class="stat-lbl">specialist agents</span></div>
            <span class="stat-sep" aria-hidden="true"></span>
            <div class="stat-item"><span class="stat-val">20/20</span> <span class="stat-lbl">compliance verified</span></div>
            <span class="stat-sep" aria-hidden="true"></span>
            <div class="stat-item"><span class="stat-val">~525</span> <span class="stat-lbl">MIPS throughput</span></div>
          </div>

          <p class="hero-now" id="hero-now-line">Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).</p>
        </section>

{selected_work_html}

{compact_exp_html}

{education_html}

{skills_html}

{writing_teaser_html}

{contact_html}

      </main>
    </div>
  </div>

{SHARED_MODAL}

{SHARED_FOOTER}

  <script src="assets/js/hero.js"></script>
  <script src="assets/js/main.js"></script>
</body>
</html>"""

    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(index_html)
    print("Generated clean index.html with editorial rows!")

def build_experience_page():
    print("Building experience.html...")
    with open(os.path.join(ROOT, 'tests', 'extracted_experience.html'), 'r', encoding='utf-8') as f:
        exp_inner_content = f.read()

    exp_page_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Experience &amp; Research Appointments, Dhruv Kithany</title>
  <meta name="description" content="Professional enterprise software engineering and academic machine learning research appointments by Dhruv Kithany.">
  <link rel="canonical" href="https://dhruvkithany.github.io/experience.html">

  <!-- Structured Data: Google Schema.org Person Graph -->
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Dhruv Kithany",
    "url": "https://dhruvkithany.github.io/",
    "sameAs": [
      "https://www.linkedin.com/in/dhruvkithany",
      "https://github.com/dhruvkithany"
    ],
    "jobTitle": "Undergraduate Researcher & Machine Learning Engineer",
    "worksFor": {{
      "@type": "Organization",
      "name": "University of Wisconsin-Madison",
      "url": "https://www.wisc.edu"
    }}
  }}
  </script>

  <meta property="og:type" content="website">
  <meta property="og:title" content="Experience &amp; Research Appointments, Dhruv Kithany">
  <meta property="og:description" content="Professional enterprise software engineering and academic machine learning research appointments by Dhruv Kithany.">
  <meta property="og:url" content="https://dhruvkithany.github.io/experience.html">
  <meta property="og:image" content="https://dhruvkithany.github.io/assets/images/og-experience.png">
  <meta name="twitter:image" content="https://dhruvkithany.github.io/assets/images/og-experience.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Experience &amp; Research Appointments, Dhruv Kithany">
  <meta name="twitter:description" content="Professional enterprise software engineering and academic machine learning research appointments by Dhruv Kithany.">

{shared_components.get_shared_head_assets()}
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2246%22 fill=%22%23070709%22 stroke=%22%23F4F3EF%22 stroke-width=%228%22/><text y=%2258%22 x=%2250%22 text-anchor=%22middle%22 font-family=%22monospace%22 font-weight=%22700%22 font-size=%2246%22 fill=%22%23F4F3EF%22>D</text></svg>">
</head>
<body class="theme-dark">
  <a href="#main-content" class="skip-link">Skip to main content</a>

{SHARED_HEADER}

  <main id="main-content" class="experience-page-wrap">
    <header class="experience-page-header">
      <h1 class="experience-page-title">Experience &amp; Research</h1>
      <p class="experience-page-desc">Complete technical breakdowns, quantitative telemetry, and architectural schematics across enterprise roles and machine learning research labs.</p>
      <div class="experience-page-meta-bar">
        <span>Federated Hermes</span>
        <span class="sep">,</span>
        <span>AEPO Lab (Waisman Center)</span>
        <span class="sep">,</span>
        <span>IDiA Lab (Precision Medicine)</span>
        <span class="sep">,</span>
        <span>Farm 2 Facts</span>
        <span class="sep">,</span>
        <span>WISCURDS</span>
      </div>
    </header>

    <div class="experience-stream" id="experience">
{exp_inner_content}
    </div>
  </main>

{SHARED_MODAL}

{SHARED_FOOTER}

  <script src="assets/js/main.js"></script>
</body>
</html>"""

    with open(os.path.join(ROOT, 'experience.html'), 'w', encoding='utf-8') as f:
        f.write(exp_page_html)
    print("Generated clean experience.html!")

def update_project_pages():
    print("Updating project pages (siris, stackscope, mindmesh, lumina, eagle)...")
    # Project pages update
    for page_name in ['siris', 'stackscope', 'mindmesh', 'lumina', 'eagle']:
        fpath = os.path.join(ROOT, f'{page_name}.html')
        if not os.path.exists(fpath): continue
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()

        content = re.sub(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\s*<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\s*<link href="https://fonts\.googleapis\.com/css2\?[^"]*" rel="stylesheet">\s*', '', content)
        if 'hack-regular.woff2' not in content:
            content = re.sub(r'<link rel="stylesheet" href="assets/css/style\.css[^"]*">', shared_components.get_shared_head_assets(), content, count=1)
        else:
            content = re.sub(r'<link rel="stylesheet" href="assets/css/style\.css[^"]*">', '<link rel="stylesheet" href="assets/css/style.css?v=11.0">', content, count=1)
        content = re.sub(r'<header class="site-header"[^>]*>.*?</header>', SHARED_HEADER, content, count=1, flags=re.DOTALL)
        content = re.sub(r'<footer class="site-footer"[^>]*>.*?</footer>', SHARED_FOOTER, content, count=1, flags=re.DOTALL)
        if 'id="global-index-modal"' not in content:
            content = content.replace(SHARED_FOOTER, SHARED_MODAL + '\n\n' + SHARED_FOOTER)

        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {page_name}.html!")

def update_writing_hub():
    print("Updating writing.html header and modal...")
    writing_path = os.path.join(ROOT, 'writing.html')
    if os.path.exists(writing_path):
        with open(writing_path, 'r', encoding='utf-8') as f:
            w_content = f.read()
        w_content = re.sub(r'<header[^>]*>.*?</header>', SHARED_HEADER, w_content, count=1, flags=re.DOTALL)
        w_content = re.sub(r'<footer[^>]*>.*?</footer>', SHARED_FOOTER, w_content, count=1, flags=re.DOTALL)
        if 'id="global-index-modal"' not in w_content:
            w_content = w_content.replace(SHARED_FOOTER, SHARED_MODAL + '\n\n' + SHARED_FOOTER)
        if 'assets/js/main.js' not in w_content:
            w_content = w_content.replace('</body>', '  <script src="assets/js/main.js"></script>\n</body>')
        with open(writing_path, 'w', encoding='utf-8') as f:
            f.write(w_content)
        print("Updated writing.html!")

if __name__ == '__main__':
    build_home()
    build_experience_page()
    update_project_pages()
    update_writing_hub()
    print("All pages successfully built by build_site.py!")
