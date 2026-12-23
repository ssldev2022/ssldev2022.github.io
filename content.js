const portfolioPosts = [
  {
    "path": "projects/brixcon-v3/",
    "category": "Projects",
    "tag": "Brixcon",
    "series": {
      "id": "brixcon",
      "part": 3
    },
    "published": true,
    "art": "calendar",
    "title": "수정의 조건",
    "excerpt": "내가 일정을 열어 둔 사이에 다른 사람이 날짜를 바꿨다면, 내 저장 버튼은 어떻게 작동해야 할까?",
    "body": "월요일 오전 9시로 잡힌 검사를 10시로 미루려고 일정을 열었다고 하자. 그사이 사무실에서 검사 날짜를 화요일로 바꾼다. 내 화면에는 아직 월요일이라고 적혀 있다.",
    "sections": [
      [
        "두 사람이 고친 일정을 한 번에 저장하지 않는다",
        [
          "내가 원한 건 한 시간 늦추는 일이다. 그런데 화면에 보이는 대로 월요일 10시를 저장하면 사무실에서 바꾼 날짜가 사라진다. 시간만 떼어 화요일 10시에 붙이면 어떨까. 화요일에도 한 시간 늦춰야 하는지는 아직 아무도 모른다.",
          "Brixcon에서는 기존 Google Calendar를 웹에서도 편집할 수 있게 했다. 두 곳에서 같은 일정을 열 수 있으니 저장할 때 내가 처음 본 일정이 지금도 그대로인지 확인한다.",
          "Google Calendar는 일정이 바뀌면 ETag라는 값도 바꾼다. 일정을 열 때 받은 값을 수정 요청에 함께 보낸다. 값이 다르면 저장을 멈추고 최신 일정을 다시 볼 수 있게 했다. 화요일 일정에도 10시가 맞는지는 그때 결정한다."
        ]
      ],
      [
        "금요일 하루를 달력에 넣으려면 토요일이 필요하다",
        [
          "종일 일정에는 또 다른 문제가 있다. 화면에서 금요일부터 금요일까지 선택하면 하루다. Google Calendar는 종료 날짜를 일정에 포함하지 않는다. 금요일 하루를 저장하려면 시작일은 금요일, 종료일은 토요일이어야 한다.",
          "웹에서 고른 마지막 날에 하루를 더해 보내고, 다시 열 때는 하루를 뺀다. 이 처리는 종일 일정에만 적용한다. 반복 일정은 이번 편집 범위에서 빼고 Google Calendar에서 직접 고치도록 했다."
        ]
      ],
      [
        "검사 순서가 바뀌면 첨부파일을 어디에 둘까",
        [
          "한 현장의 두 번째 검사에 사진을 첨부했다고 하자. 첫 번째 검사를 지우면 두 번째 검사가 첫 번째로 올라온다. 파일을 목록의 두 번째 칸에 그대로 두면 엉뚱한 검사에 사진이 붙을 수 있다.",
          "날짜나 메모까지 바뀌어 어느 검사에 붙였는지 확신할 수 없을 때는 그 현장의 보관함에서 파일을 찾을 수 있게 했다. 검사 한 건과의 연결을 놓쳐도 어느 현장의 사진인지까지 잃을 필요는 없다.",
          "첫 버전에서 촬영일을 읽을 수 없는 사진은 원래 폴더에 뒀다. 이번에는 사진을 어느 검사에 붙일지 결정하는 자리에서 같은 고민을 했다."
        ]
      ]
    ],
    "en": {
      "title": "Before Saving",
      "excerpt": "What should happen if someone changes the date while I’m editing the time?",
      "body": "Suppose I open a Monday 9 a.m. inspection to move it to 10. While I’m editing, someone in the office reschedules it for Tuesday. My screen still says Monday.",
      "sections": [
        [
          "When two people edit the same event",
          [
            "Saving Monday at 10 would undo the date change. Merging my time into Tuesday sounds helpful, but nobody has decided whether Tuesday’s inspection should move back an hour.",
            "I added editing to the web app while keeping the existing construction calendar in Google Calendar. People can edit the same event in either place.",
            "I send the event’s original ETag with the update. If the event has changed, the write stops. I can load the latest schedule and decide whether 10 still makes sense for Tuesday."
          ]
        ],
        [
          "Why a Friday inspection ends on Saturday",
          [
            "The web form includes the last day I select. Google Calendar excludes the end date for an all-day event. A one-day Friday inspection starts on Friday and ends on Saturday in the calendar data.",
            "I add a day when saving and subtract it when reopening the form. That conversion only applies to all-day events. Recurring events stay in Google Calendar for editing."
          ]
        ],
        [
          "Where photos go when the inspection list changes",
          [
            "Imagine attaching a photo to the second inspection on a job site. Delete the first inspection and the second moves up. Keeping the photo in slot two could attach it to a different inspection.",
            "If changes to the date, notes or order make the match uncertain, the file remains available in the site archive. I can still identify the site even when I can’t identify the inspection.",
            "In the first version, I left photos with missing capture dates in their original folders. This time, the same question came up when deciding which inspection a photo belonged to."
          ]
        ]
      ]
    }
  },
  {
    "path": "projects/brixcon-v2/",
    "category": "Projects",
    "tag": "Brixcon",
    "series": {
      "id": "brixcon",
      "part": 2
    },
    "title": "시스템이 되는 과정",
    "excerpt": "직원은 내 휴가가 승인됐는지 궁금하다. 관리자는 팀 전체의 일정을 봐야 한다.",
    "art": "http",
    "label": "BRIXCON / VERSION 2",
    "body": "휴가 신청 한 건은 Slack 대화에서 다시 찾을 수 있다. 팀 전체의 신청을 모아 보려면 대화를 하나씩 열어야 한다.",
    "sourceNote": "Brixcon 시리즈 2편입니다. Slack 기반 업무 도구에서 웹 기반 운영 시스템으로 확장하는 과정을 기록합니다.",
    "sections": [
      [
        "직원과 관리자의 조회 범위를 나눴다",
        [
          "Brixcon의 두 번째 버전에서는 Slack에서 시작하던 업무를 웹으로 옮겼다. 직원은 로그인해서 자신의 급여와 휴가, 비용 정산 내역을 확인한다. 관리자는 여러 사람의 기록을 한 화면에서 비교하고 조정한다.",
          "관리자, 사무직, 직영팀으로 권한을 나눴다. 일반 직원에게는 다른 직원의 급여와 개인 정산 내역이 보이지 않는다."
        ]
      ],
      [
        "근무시간으로 주급을 계산하고 급여 명세서를 출력한다",
        [
          "근무시간을 입력하면 주급을 계산하고, 서명란이 있는 양식으로 출력할 수 있게 했다. 휴가 신청과 승인, 비용 정산과 영수증 첨부도 웹에 연결했다.",
          "시급을 바꾸는 경우를 생각해 보면, 이번 주에 적용한 시급이 지난달 급여까지 바꿔서는 안 된다. 내가 화면에서 값을 바꿀 때 이전 기록까지 확인하는 이유다."
        ]
      ],
      [
        "회사별로 발주 관리 단위를 나눴다",
        [
          "Brixcon은 현장마다 발주를 관리한다. NVY는 회사 전체에서 발주를 관리한다. 같은 앱을 쓰지만 회사별로 자료와 접근 권한을 분리했다.",
          "발주서에는 표지와 인보이스를 합친 PDF가 따라온다. 저장 요청을 두 번 보내도 발주서가 한 건만 생겨야 한다."
        ]
      ],
      [
        "Drive에 있는 파일을 웹의 업무 기록과 연결했다",
        [
          "기존 App Hub의 자료를 바탕으로 필요한 기능부터 옮겼다. 첨부파일과 문서는 Google Drive에 두고 앱에서 해당 기록과 연결했다. 현장 사진은 직원이 화면을 닫아도 촬영일에 따라 정리되도록 별도로 처리한다.",
          "웹은 Next.js와 React, TypeScript로 만들었다. 데이터는 Supabase의 PostgreSQL에 저장하고 파일 처리에는 Google Drive와 Google Cloud를 쓴다."
        ]
      ],
      [
        "저장한 결과와 계정별 접근 범위를 확인한다",
        [
          "내가 업무 규칙을 정리하고 Codex와 함께 구현을 수정했다. 화면에서 직접 입력한 뒤 저장된 값과 계정마다 보이는 범위를 확인한다. V2에서 일부 기능은 운영에 들어갔고 나머지는 기존 도구와 함께 쓰면서 옮기는 중이다."
        ]
      ]
    ],
    "en": {
      "title": "Becoming a System",
      "excerpt": "An employee checks a leave request. A manager needs the whole team’s schedule.",
      "body": "Building on the first version connecting Slack and Google Workspace, I’m developing a web-based operations system where employees and managers handle tasks according to their roles.",
      "sourceNote": "Part 2 of the Brixcon series, documenting the move from Slack-based tools to a web-based operations system.",
      "sections": [
        [
          "Moving Slack workflows to a shared web app",
          [
            "The first version began by connecting recurring work at Brixcon through Slack and Google Workspace. It brought field reports, purchase orders, schedules, and time-off requests into workflows within the tools the team already used.",
            "In Version 2, I’m moving these workflows into dedicated web interfaces for the company. The goal is for employees to log in, see the features and records relevant to their roles, and submit, review, and edit requests in one place. Brixcon and NVY share the same app, while access and business records remain separated by company."
          ]
        ],
        [
          "Separating employee and manager access",
          [
            "Slack was a useful place to start work alongside a conversation. As the number of records grew, however, we needed screens that showed the current state of work separately from those conversations.",
            "Employees need a place to check their own pay, time off, and expense reimbursements. Managers need screens for comparing and adjusting records across the team. Who can view which records, and which fields they can edit themselves, also varies by workflow.",
            "Alongside adding features, Version 2 focuses on clarifying what information each user needs and what actions they can take."
          ]
        ],
        [
          "Calculating weekly pay and generating purchase orders",
          [
            "The web system currently connects time-off requests and approvals, work hours and weekly pay calculations, expense reimbursements with receipt attachments, and purchase-order creation and editing. Payroll records can also be printed in a form with signature fields.",
            "Purchase orders receive a number, then combine a cover sheet and an invoice into a saved PDF. Brixcon manages orders by job site, while NVY manages company-wide orders. In Settings, employees can update their contact and emergency contact information and upload documents such as driver’s licenses or OSHA cards.",
            "Access is divided among administrators, office staff, and in-house crews. Shared business records are separated from personal records, and regular employees cannot view other employees’ pay or personal reimbursement information."
          ]
        ],
        [
          "Linking Drive files to web records",
          [
            "I’m starting with records from the existing App Hub and connecting the workflows we need to web features. Attachments and business documents remain in Google Drive, while the app manages the relationships between records and files.",
            "The automation that organizes site photos by the date they were taken continues to run separately. By separating the web interface from background tasks, processing can continue without someone keeping a page open.",
            "The main technologies are Next.js, React, TypeScript, PostgreSQL on Supabase, Google Drive, and Google Cloud. Rather than replacing every existing workflow at once, I’m making the transition while checking how each connected feature behaves."
          ]
        ],
        [
          "Checking saved data and account permissions with Codex",
          [
            "I define the features and rules needed in day-to-day work, then implement and revise them with Codex. I use the screens to find awkward interactions and check that saved results and access boundaries behave as intended.",
            "This version has given me more frequent reminders that small rules can affect the whole system. Changing an hourly rate must not change past pay. Resubmitting a save request must not create a duplicate purchase order. Even when employees use the same screen, the records they can see must depend on who they are.",
            "Version 2 is a process of incorporating these operational requirements one by one. Some features are already in use, while others are being introduced alongside the existing system. I plan to keep refining it through direct use."
          ]
        ]
      ]
    },
    "published": true
  },
  {
    "path": "projects/slack-integration/",
    "category": "Projects",
    "tag": "Brixcon",
    "title": "문제의 발견",
    "excerpt": "현장 보고를 Slack에 올린 뒤에도 업무는 계속 생긴다.",
    "art": "slack",
    "label": "BRIXCON / OPERATIONS",
    "body": "오늘 올린 사진이 어제 찍은 사진이면 어느 날짜에 넣어야 할까. 현장 보고를 정리하다 보면 이런 판단을 매번 누군가가 한다.",
    "sections": [
      [
        "Slack에서 받은 현장 보고를 Sheets에 기록했다",
        [
          "팀은 이미 Slack을 쓴다. 현장과 날짜, 작업 내용, 근무시간을 Slack에 입력하면 내용을 확인한 뒤 Google Sheets에 작성자와 함께 기록하도록 했다. 기존 Forms와 Apps Script를 쓰는 업무도 그대로 뒀다."
        ]
      ],
      [
        "수정한 보고서와 Drive의 PDF를 대조했다",
        [
          "저장한 보고서를 다시 열어 수정하고 필요할 때 PDF를 만들어 현장별 Drive 폴더에 넣도록 했다. Slack에 전송됐다는 응답이 와도 파일에는 수정 전 내용이 들어갈 수 있다. 테스트할 때는 시트에 남은 값과 PDF를 함께 열어 봤다."
        ]
      ],
      [
        "현장별 발주 번호를 발급하고 휴가 승인을 일정에 연결했다",
        [
          "발주에는 현장별 PO 번호가 필요하다. 번호를 발급하고 표지와 인보이스를 하나의 PDF로 합쳐 해당 폴더에 저장했다.",
          "휴가는 신청서를 보낸 뒤에도 승인 여부가 달라진다. 신청과 승인을 구분하고 결과를 기록과 일정에 연결했다."
        ]
      ],
      [
        "사진의 촬영일을 읽어 원본을 옮겼다",
        [
          "사진을 올린 날짜와 찍은 날짜가 다르면 보고서에서 사진을 찾기가 어렵다. 그래서 EXIF에서 촬영일을 읽어 분류했다. 촬영일이 없는 사진은 사람이 확인할 수 있도록 원래 폴더에 뒀다.",
          "파일을 복사하면 같은 사진이 두 장 생긴다. 기존 파일의 이름을 바꿔 옮긴 다음 파일 ID와 내용이 그대로인지 확인했다."
        ]
      ],
      [
        "Codex와 구현한 기능을 저장 단계까지 검토했다",
        [
          "나는 현장에서 쓰는 규칙을 정리하고 Codex가 제안한 방법을 비교했다. 직접 써보면서 저장 도중에 실패하면 어떤 기록이 남는지, 요청을 다시 보내면 같은 파일이 두 번 생기는지 따져 봤다. 기능마다 실제로 써보고 확인한 범위는 다르다.",
          "Slack에서 신청을 받는 일까지 연결하고 나니 팀 전체의 신청이 지금 어떤 상태인지 한눈에 보고 싶었다. 그 화면을 만드는 일은 두 번째 버전에서 시작했다."
        ]
      ]
    ],
    "en": {
      "title": "Finding the Problem",
      "excerpt": "A field report lands in Slack. The paperwork continues.",
      "body": "A photo taken yesterday arrives today. Which date should it go under?",
      "sections": [
        [
          "Tracing the paperwork after a field report",
          [
            "Field and office work at Brixcon involves connected tasks: daily reports, purchase orders, schedules, and time-off requests. Sending an update does not finish the job. It still needs a site and date, a way to find the related photos and documents, and a way for the next person to see revisions.",
            "That work between steps was what I wanted to address: turning a conversation into a record, putting files in the right place, and keeping the pieces connected so they could be found later. Version 1 began as a way to connect those steps within Slack and Google Workspace, tools the team already used."
          ]
        ],
        [
          "Connecting Slack to Sheets and Drive",
          [
            "Instead of beginning with an entirely new application, I connected where work started with where its results were kept. Slack provided a place to enter and review information, Google Sheets held structured records, and Google Drive held files such as photos and PDFs.",
            "Separating those roles made the integration requirements concrete. Receiving a message was only one step. The selected site had to map to the right folder, dates and authors had to remain attached to records, and users needed a way to check the result. Existing Forms and Apps Script workflows stayed in place while I connected the workflows we needed."
          ]
        ],
        [
          "Checking a revised report against its PDF",
          [
            "For a daily report, entering the site, date, work description, and hours is the starting point. The input then needs to be checked and saved, and the saved report needs to remain available for review and editing. When a document is needed, the workflow generates a PDF from the record and connects it to the site folder.",
            "Building this made the difference between “sent” and “finished” more concrete. A response in Slack did not by itself prove that the record had been saved. If a report changed, we also needed to distinguish the current record from the version represented by its PDF.",
            "I therefore checked the saved records and generated files alongside the input screen. I began treating a feature as the whole path from entry through saving, retrieval, and revision."
          ]
        ],
        [
          "Assigning PO numbers and tracking leave approvals",
          [
            "A purchase order needs to leave behind a numbered document. I connected site-specific PO numbering with a workflow that combines a cover sheet and invoice into a PDF and saves it in the appropriate folder. Creating the document and making it retrievable later were both part of the job.",
            "Time off introduced a different set of rules. Submitting a request and approving it are separate steps, and the decision needs to connect to the relevant records and calendar. Site schedules also need to distinguish planned dates from completed work.",
            "These workflows can all look like forms that save data, yet each has a different definition of completion. I learned to identify what needs to be recorded and who acts next before trying to give every workflow the same interface."
          ]
        ],
        [
          "Sorting original photos by EXIF date",
          [
            "With site photos, I needed to think beyond the moment a file arrived. Finding it later depends on knowing where and when it was taken. I built a workflow that accepts JPG/JPEG files from a site-specific photo inbox and moves them into folders for their capture dates.",
            "The date rule mattered: the upload date may differ from the capture date. I used the capture information in EXIF. When a valid capture date is unavailable, the file stays in its original location for someone to check instead of being assigned a guessed date.",
            "For valid files, the workflow renames and moves the same file rather than creating a new copy. I checked that the file ID and contents remained intact. Useful automation needs a clear reason for each action, as well as the ability to perform it."
          ]
        ],
        [
          "Reviewing failed saves and repeated requests with Codex",
          [
            "I defined the required workflows and rules, then worked with Codex on implementation and revisions. I compared approaches, tried the screens, and revisited the requirements and code whenever the result differed from what the work needed.",
            "My questions changed along the way. “Can this feature be built?” became “What remains if saving fails?”, “What happens if the same request is sent again?”, and “Which record should be treated as the source of truth?” Answering those questions required an understanding of the work itself.",
            "The speed of producing a working result did not always match the speed of my understanding. I still needed to deepen my understanding enough to explain where requests went and what data remained. Even with AI helping implement the system, defining the rules and judging the outcome remained my responsibility."
          ]
        ],
        [
          "Planning a shared view of pending work",
          [
            "V1 connected workflows for field reports, purchasing, schedules, time off, and file organization. Operational and validation coverage varies by feature, so I would not describe every part as equally complete. What became much clearer was what each input needed to leave behind and where it belonged.",
            "Connecting the workflows also exposed the next need: a view of the current state of accumulated records, alongside the conversations that started them. Employees need to see their own records, managers need a broader view, and access must depend on the person using the system.",
            "That question led to Version 2, a web-based operations system. V1 was the first step in discovering the operational rules and turning connections between existing tools into working workflows."
          ]
        ]
      ]
    },
    "series": {
      "id": "brixcon",
      "part": 1
    },
    "published": true
  },
  {
    "path": "reflections/what-to-delegate-to-ai/",
    "category": "Learning",
    "tag": "AI",
    "title": "시행착오",
    "excerpt": "Codex와 만든 기능이 어디서 실패하는지 내가 설명할 수 있을까.",
    "art": "notes",
    "label": "AI / LEARNING",
    "body": "Brixcon에서 왜 이 기능이 필요한지는 내가 설명할 수 있다. 그런데 Slack에서 보낸 요청이 중간에 사라지면 어디부터 열어봐야 할지 바로 답하기 어렵다.",
    "sourceNote": "CS 545 Week 2의 Cocoa Reading Response와 AI를 활용해 개발한 경험을 바탕으로 쓴 글입니다.",
    "sections": [
      [
        "Codex가 제안한 방법을 골라 업무 도구를 만들었다",
        [
          "불편한 일을 설명하면 Codex가 몇 가지 방법을 제안했다. 그중 하나를 골라 구현하고 직접 써봤다. 안 되는 부분을 알려주면 금방 다음 버전을 써볼 수 있었다.",
          "그렇게 몇 번을 오가면 기능은 작동한다. 나는 아직 첫 번째 방법이 왜 안 됐는지 모를 때가 있다."
        ]
      ],
      [
        "Cocoa 논문을 읽으며 떠올린 시행착오",
        [
          "논문에서 한 참여자가 이것저것 읽고 시도하는 동안 아이디어가 생긴다고 했다. 그 대목이 기억에 남는다. 직접 코드를 읽다가 애초에 내가 묻고 싶었던 게 다른 문제였다는 걸 알 때가 있다. 처음부터 답을 받으면 그 질문을 떠올릴 기회도 지나간다."
        ]
      ],
      [
        "Slack에서 보낸 요청 하나를 다시 따라가 보려 한다",
        [
          "당장 현장에 필요한 도구를 만들 때는 빨리 써보는 편이 좋다. 내가 계속 다루고 싶은 기술이라면 조금 돌아가더라도 코드를 읽고 직접 계산해 보는 시간이 필요하다.",
          "어디까지 맡길지는 아직 잘 모르겠다. 우선 이미 만든 기능에서 Slack 입력 하나를 골라 어디로 전달되는지, 어떤 값이 저장되는지, 저장에 실패하면 무엇이 남는지 직접 따라가 보려고 한다."
        ]
      ]
    ],
    "en": {
      "title": "Trial and Error",
      "excerpt": "Could I trace a failure in the tool I built with Codex?",
      "body": "As AI helps me do more, I find myself thinking more often about what I still need to do myself.",
      "sourceNote": "Based on my CS 545 Week 2 reading response on Cocoa and my experience developing with AI.",
      "sections": [
        [
          "Building a Brixcon tool with Codex",
          [
            "When building internal tools for Brixcon, I started by thinking about what made the work difficult. I asked Codex about possible approaches and chose the options that seemed reasonable. I implemented them, tried them out, and revised what did not work. That process produced tools that actually worked.",
            "How well I understood those tools was a separate question. I could explain which features were needed, but that did not necessarily mean I could explain how a request moved through the system or where to start looking when something failed. The pace of finishing a tool did not always match the pace of my understanding."
          ]
        ],
        [
          "Reading about experimentation in the Cocoa study",
          [
            "While reading the paper on Cocoa, I particularly related to a participant’s observation that reading and trying things out can itself generate ideas. Trial and error often feels like a cost to reduce. Yet some things only become clear through doing: what I did not know, why my original question was incomplete, or how another approach came to mind.",
            "Letting AI do that work can get me to a result quickly. Whether I can then explain the path I took, or find my way through a slightly different problem, needs a separate check. In an area I want to keep learning, I think I need to leave some of that process for myself."
          ]
        ],
        [
          "Deciding when to work through the code myself",
          [
            "That does not mean I want to make using less AI a goal in itself. Solving a real work problem and learning a new concept start with different purposes. Sometimes I need to build a tool quickly and try it out. At other times, I need to do the calculations and read the code myself, even if that takes longer.",
            "The question I want to use as a guide goes beyond “Can AI do this task?” It is closer to “After I delegate this, what should I understand?” Even if I do not write every line of code myself, I want to understand how the features I choose work and have a basis for checking their results."
          ]
        ],
        [
          "Tracing a Slack request as my next exercise",
          [
            "For now, I want to start by revisiting projects I have already built. Where does a single input from Slack go? What data is stored? What changes when something fails? I want to use a working tool as a starting point to fill the gaps in my understanding.",
            "Using AI well seems to involve both delegating work and choosing which parts to keep as my own experience. I have not clearly drawn that boundary yet. But the next time I build something, I want to look at what stays with me as well as what gets produced."
          ]
        ]
      ]
    },
    "published": true,
    "series": {
      "id": "ai",
      "part": 1
    }
  },
  {
    "path": "reflections/making-importance-understood/",
    "category": "Learning",
    "tag": "HCI",
    "title": "생각의 형태",
    "excerpt": "내가 중요하다고 느낀 일을 다른 사람에게 설명하려면 어디서부터 시작해야 할까.",
    "art": "portfolio",
    "label": "HCI / PERSPECTIVE",
    "body": "여러 조직에서 일하면서 내가 중요하다고 여기는 문제를 설명할 때 자주 말이 막혔다. 어디서부터 불편했는지는 기억나는데, 그게 누구에게 얼마나 영향을 주는지 말하려면 생각이 잘 정리되지 않는다.",
    "sourceNote": "CS 545 Week 1 Reading Response에 담았던 생각을 바탕으로 쓴 글입니다.",
    "sections": [
      [
        "HCI 수업에서 좋은 연구의 기준을 읽었다",
        [
          "수업 전까지 HCI라고 하면 쓰기 편한 화면부터 떠올렸다. 첫 Reading Response에서 읽은 글은 서로 다른 연구가 어떤 기여를 했는지, 좋은 연구를 무슨 기준으로 판단할지 묻고 있었다.",
          "조직에서 내가 겪은 어려움도 이 질문과 닮아 있다. 내 자리에서 매일 보이는 일이 다른 사람에게는 보이지 않을 수 있다. 어떤 상황을 봤는지부터 설명해야 상대도 자기 경험과 비교할 수 있다."
        ]
      ],
      [
        "숫자로 비교하기 힘든 문제는 누가 판단할까",
        [
          "같은 기준이 있으면 서로의 생각을 비교하기 편하다. 그런데 측정하기 쉬운 항목부터 표에 넣다 보면 숫자로 표현하기 어려운 경험은 어느 칸에 써야 할까. 누가 그 항목을 골랐는지도 궁금해진다."
        ]
      ],
      [
        "막연한 불편을 함께 검토할 수 있는 질문으로 바꾸는 연습",
        [
          "내가 수업에서 연습하고 싶은 건 이 부분이다. 서로 같은 단어를 다르게 쓰고 있는지, 설계를 바꿔야 하는지, 직접 만들어 보면 답이 나올지 구분해 보고 싶다.",
          "내가 생각하는 제너럴리스트는 서로 다른 일을 하는 사람들이 각자 어디서 막혔는지 듣고, 함께 손댈 수 있는 문제로 정리해 주는 사람이다. 지금은 내가 겪은 일부터 글로 설명해 본다."
        ]
      ]
    ],
    "en": {
      "title": "The Shape of a Thought",
      "excerpt": "How do I explain why something matters to me?",
      "body": "There was a gap between feeling that something mattered and communicating its importance to someone else.",
      "sourceNote": "Based on ideas from my CS 545 Week 1 reading response.",
      "sections": [
        [
          "Explaining a problem across teams",
          [
            "Across different groups and organizations, I noticed that some things could have a large effect on the whole without being easy to see. I felt sure they mattered, but putting that feeling into words for someone else was difficult. The importance I felt did not always come across with the same weight.",
            "In those moments, simply insisting more strongly on my feeling probably would not help. I needed to explain what I had observed, who was affected and how, and what we might change together. Connecting those pieces felt harder than I had expected."
          ]
        ],
        [
          "Reading about research contributions in HCI",
          [
            "Before this course, I mainly thought of HCI (Human-Computer Interaction) as a field concerned with making UI/UX easy to use. But the reading for my first response asked what makes good research and how we can understand different problems and contributions using shared criteria.",
            "Those questions overlapped with difficulties I had experienced in organizations. Something that obviously matters to one group may not seem as important to another. For people with different perspectives to make judgments together, I began to think they needed a common language for explaining their contributions and the problems they saw."
          ]
        ],
        [
          "Questioning what shared metrics leave out",
          [
            "At the same time, I wondered who gets to decide what is important. The same problem can carry different weight depending on someone’s position and experience. Some problems are also hard to compare numerically. If we rely only on what is easy to measure, what might we leave out?",
            "I want to distinguish between developing shared criteria and believing those criteria can explain everything. They can give us a starting point for understanding one another’s thinking. But the experiences and context that fall outside them do not disappear."
          ]
        ],
        [
          "Practicing how to frame a shared problem",
          [
            "What I want to practice in this course is turning the impressions in my head into problems I can explain. Does a problem require clearer concepts, a change in design, or an implementation to test an idea? I want to take a step beyond a vague feeling that something matters.",
            "This is also close to the kind of generalist I hope to become: someone who connects the problems different people see and explains them in a way that lets people work on them together. I am still developing that ability, and writing about my experiences seems like one way to practice it."
          ]
        ]
      ]
    },
    "published": true,
    "series": {
      "id": "hci",
      "part": 1
    }
  },
  {
    "path": "projects/irix-scope/",
    "category": "Projects",
    "tag": "IRIX",
    "series": {
      "id": "irix",
      "part": 1
    },
    "published": true,
    "art": "irix-scope",
    "title": "보이는 범위",
    "excerpt": "보고서에서 고객사 하나를 고르는 일과 그 고객사로 로그인하는 일은 화면에서 어떻게 달라야 할까?",
    "body": "IRIX는 여러 고객사의 마케팅 업무를 한곳에서 관리하려고 만든 직원용 웹앱이다. 대시보드에서 방문과 문의를 보고, CRM에서 상담 메모와 다음에 할 일을 확인한다. 지금은 가상 데이터로 이 흐름을 시험하고 있다.",
    "sections": [
      [
        "고객사를 고르고 CRM을 열어 봤다",
        [
          "대행사 직원이 A사의 월간 보고서를 보고 있다. 그때 B사에서 전화가 오면 CRM을 열고 바로 B사의 지난 상담을 찾아야 한다. 보고서에서 A사를 골랐다는 이유로 B사의 전화 기록까지 사라지면 곤란하다.",
          "이번에는 A사 담당자가 자기 회사의 보고서를 보고 있다고 하자. 첫 화면의 그래프는 직원이 본 것과 똑같다. 그런데 CRM을 열었을 때 B사 이름이 검색 결과에 한 줄이라도 뜨면 안 된다."
        ]
      ],
      [
        "필터는 보고서에만, 역할은 앱 전체에 적용했다",
        [
          "직원 화면에서 고객사를 고르면 보고서의 조회 조건만 바뀐다. 고객사 역할로 들어가면 서버에서 그 회사의 데이터만 골라 대시보드와 CRM을 구성한다. 다른 회사를 선택할 수 없도록 고객사 선택란도 고정했다.",
          "이 차이를 확인하려고 테스트 계정을 여러 개 오가는 대신, 권한이 있는 관리자가 직접 고객사 화면으로 전환할 수 있게 했다. 고객사를 고르기 전에 창을 닫으면 원래 보던 화면에 그대로 남는다."
        ]
      ],
      [
        "전환 전후에 적은 메모를 분리했다",
        [
          "직원 화면에서 메모 하나를 적고 고객사 화면으로 넘어간다. 방금 적은 글이 그대로 보인다면 어느 역할로 쓴 메모를 지금 보고 있는 걸까.",
          "직원용 샘플에서는 같은 브라우저 탭에서도 로그인 세션과 역할, 고객사에 따라 변경 내용을 나눠 보관한다. 다른 직원과 공유되는 업무 기록은 아직 없다. 실제 기록을 저장할 때는 누가 로그인했는지와 그때 어느 회사의 어떤 역할로 작업했는지를 함께 남길 계획이다."
        ]
      ]
    ],
    "en": {
      "title": "Who Gets to See What",
      "excerpt": "A report filter and a client account can show identical charts. What happens when you open the CRM?",
      "body": "I’m building IRIX for a marketing team that works with several clients. The dashboard shows visits and inquiries. The CRM holds notes and follow-up tasks. I use sample data to test how people move between the two.",
      "sections": [
        [
          "Open the CRM while looking at a report",
          [
            "An agency employee is reviewing Company A’s monthly report when Company B calls. They need B’s last conversation at hand. Filtering the report to A shouldn’t hide B’s history in the CRM.",
            "Now imagine someone from Company A looking at the same chart. When they open the CRM, even a single search result naming Company B would be out of place."
          ]
        ],
        [
          "A filter belongs to a report. A role travels across pages.",
          [
            "For staff, picking a client changes the report query. In client mode, the server builds both pages from that client’s data alone. The client selector stays fixed.",
            "I added a role switcher for authorized managers to try the client view without signing in again. Closing the picker before choosing a client leaves the previous view intact."
          ]
        ],
        [
          "Keeping sample notes separate",
          [
            "Write a note in staff mode, then switch to a client view. If the note follows you, whose view are you actually testing?",
            "The staff demo separates edits within a tab by login session, role and client. These notes aren’t shared with colleagues. When we introduce persistent records, I plan to keep both the identity of the person who signed in and the role and client they were working under."
          ]
        ]
      ]
    }
  },
  {
    "path": "projects/irix-approval/",
    "category": "Projects",
    "tag": "IRIX",
    "series": {
      "id": "irix",
      "part": 2
    },
    "published": true,
    "art": "irix-approval",
    "title": "승인의 유효기간",
    "excerpt": "내일 아침으로 예약한 글에서 오늘 밤 제목 한 줄을 고치면 어떻게 될까?",
    "body": "“예약 전에 확인할 세 가지”라는 제목으로 검수를 마쳤다고 하자. 예약까지 걸어 둔 뒤 누군가 제목을 “예약하면 무조건 받을 수 있는 세 가지”로 고친다. 본문은 한 글자도 바뀌지 않았다.",
    "sections": [
      [
        "키워드 열 개로 시작하는 작성 화면을 만들었다",
        [
          "IRIX의 자동 블로그 체험판에서는 고객사를 고르고 한 번에 키워드를 열 개까지 넣는다. 준비해 둔 주제에는 예시 원고가 나오고 처음 보는 주제에는 채워야 할 자리가 표시된 틀이 나온다. AI로 원고를 생성하거나 외부 블로그에 발행하는 단계는 연결하지 않았다.",
          "한 번에 여러 편을 열어 두면 어느 글을 어디까지 봤는지 헷갈린다. 원고마다 검토할 부분이 있는지, 승인을 받았는지, 언제 내보내기로 했는지 표시했다. 예약은 화면에서만 시험한다."
        ]
      ],
      [
        "제목과 본문이 그대로면 예약도 그대로 둔다",
        [
          "저장 버튼을 누를 때마다 예약을 지우면 검토하러 들어왔다가 무심코 저장한 사람도 시간을 다시 잡아야 한다. 그래서 저장할 제목과 본문을 이전 값과 먼저 비교한다.",
          "둘 다 같으면 아무것도 바꾸지 않는다. 한 글자라도 달라지면 승인과 예약 시각을 함께 지운다. 오탈자도 예외가 없다. 가격의 0 하나를 지운 게 오탈자 수정인지 가격 변경인지 프로그램은 모른다."
        ]
      ],
      [
        "같은 원고를 복사해 두고 두 글의 상태를 확인했다",
        [
          "예약한 글을 복사하면 같은 고객사에 제목과 본문이 똑같은 글이 두 편 생긴다. 테스트에서는 원래 글은 예약을 유지하고 복사본에만 중복 표시가 붙는지 확인했다. 그다음 원래 글을 고쳐 승인과 예약이 모두 풀리는지도 봤다.",
          "첫 예시의 ‘무조건’은 자동 검사에서 걸린다. 그 단어만 빼면 실제로 세 가지를 모두 받을 수 있는지는 여전히 알 수 없다. 그래서 문구를 검사하는 단계와 사람이 원고를 승인하는 단계를 따로 뒀다."
        ]
      ]
    ],
    "en": {
      "title": "When Approval Expires",
      "excerpt": "An article is scheduled for tomorrow morning. Tonight someone changes the headline.",
      "body": "Imagine approving “Three things to check before booking.” Someone schedules it, then changes the headline to “Three things every booking guarantees.” The body hasn’t changed at all.",
      "sections": [
        [
          "Starting a batch of drafts",
          [
            "In the IRIX blog prototype, staff choose a client and enter up to ten keywords. Familiar topics return sample copy. New topics get a template with blanks. AI generation and external publishing are still disconnected.",
            "With several drafts open, it’s easy to lose track of which ones need attention. Each draft shows outstanding checks, approval and a simulated schedule."
          ]
        ],
        [
          "Saving unchanged copy keeps the schedule",
          [
            "Clearing the schedule on every save would penalize anyone who opened a draft to read it and hit Save out of habit. I compare the new title and body with the stored text first.",
            "If both match, nothing changes. Editing even one character clears approval and the scheduled time. Deleting a zero in a price might fix a typo or change the offer. The program can’t tell."
          ]
        ],
        [
          "Testing a duplicate alongside its original",
          [
            "I checked what happens when a scheduled draft is copied for the same client. The original keeps its schedule. The duplicate gets flagged. Editing the original then clears its approval and date.",
            "The Korean wording in my opening example includes a term the checker flags as an absolute claim. Removing that word tells us nothing about whether the customer gets all three things. A person still has to check the offer."
          ]
        ]
      ]
    }
  },
  {
    "path": "projects/irix-journal/",
    "category": "Projects",
    "tag": "IRIX",
    "series": {
      "id": "irix",
      "part": 3
    },
    "published": true,
    "art": "irix-journal",
    "title": "같은 향, 다른 첫 문장",
    "excerpt": "한쪽 글은 오렌지를 자르는 소리로 시작하고, 다른 글은 두 향 중 하나를 골라 준다.",
    "body": "IRIX에서 블로그 원고를 자동으로 만들려면 먼저 어떤 글을 받고 싶은지 정해야 했다. 향을 다루는 브랜드의 기존 사진을 놓고 영문 에세이 다섯 편과 가이드 다섯 편을 만들어 봤다.",
    "sections": [
      [
        "오렌지를 자르는 아침과 향을 고르는 오후",
        [
          "에세이 한 편은 아침 식탁에서 시작한다. 오렌지를 반으로 가르고 접시 두 개에 나눈다. 아침에 맡은 냄새가 집을 나설 때 다시 떠오르고, 그때 향이 등장한다.",
          "같은 향을 소개하는 가이드에서는 첫 문단에 레몬과 오렌지 쪽이 좋은지, 따뜻한 장미 향 쪽이 좋은지부터 적었다. 두 제품 사이에서 고르는 사람에게 아침 식탁 이야기를 먼저 읽게 할 이유가 없었다."
        ]
      ],
      [
        "두 원고를 실제 지면에 나란히 올렸다",
        [
          "로컬 미리보기에서 한 편씩 읽거나 두 편을 나란히 볼 수 있게 했다. 왼쪽과 오른쪽에 놓인 글을 바꾸고, 같은 사진이 어느 문장 다음에 나오는지도 비교할 수 있다.",
          "내가 비교하고 싶었던 건 제품 이름이 처음 나오는 위치였다. 가이드에서는 이름을 늦게 알려줄수록 앞에서 읽은 특징이 어느 쪽에 해당하는지 되짚어야 한다. 에세이는 식탁에 앉기도 전에 제품 이름부터 나오면 뒤의 장면이 광고 문구처럼 읽힌다."
        ]
      ],
      [
        "키워드보다 먼저 적어둘 질문",
        [
          "지금 편집 기준에는 글마다 독자가 결정할 일을 한 문장으로 적어보자는 항목이 있다. 예를 들어 ‘프로필 촬영’과 ‘사원증 사진’은 다른 검색어다. 그런데 둘 다 같은 사진을 써도 되는지 묻는다면, 사진 한 장 위에 두 규격의 잘리는 영역을 겹쳐 보여주는 글 한 편이면 된다.",
          "열 편은 로컬 미리보기에서 멈췄다. 아직 IRIX에서 이 판단을 자동으로 내리지는 않는다. 다음에 작성 화면을 고친다면 키워드를 입력하는 칸 옆에 짧은 질문을 하나 두고 싶다. “이 글을 읽고 나면 무엇을 고를 수 있나요?”"
        ]
      ]
    ],
    "en": {
      "title": "One Scent, Two Openings",
      "excerpt": "One piece opens in a kitchen. The other helps someone choose between two fragrances.",
      "body": "Before asking IRIX to produce drafts, I wanted examples of what I would actually like to read. I put together five short essays and five guides in English using existing photography from a fragrance brand.",
      "sections": [
        [
          "An orange at breakfast and a choice at the counter",
          [
            "One essay starts at a kitchen table. An orange is cut in half and shared between two plates. The scent comes back as someone leaves the house. That’s when the fragrance enters the story.",
            "The guide introduces the same scent by asking readers to choose between lemon softened by orange and a warmer rose. Someone weighing two options shouldn’t have to sit through breakfast first."
          ]
        ],
        [
          "Putting two pieces side by side",
          [
            "I built a local preview to read one piece at a time or compare two. I could swap the columns and see where a photograph landed in relation to the copy.",
            "I wanted to see when each piece first named the product. Delay the names in a guide and readers have to go back to match descriptions to products. Put the product name before breakfast in the essay and the scene starts to read like an ad."
          ]
        ],
        [
          "The question before the keyword",
          [
            "The editorial notes now ask what a reader needs to decide. “Profile photography” and “employee ID photos” are two search terms. If both readers want to know whether they can use the same picture, one article showing both crops on a single photograph could answer them.",
            "The ten pieces stayed in the local preview. IRIX doesn’t make that editorial decision automatically. The next field I’d like to try beside the keyword box is a question: “What can someone choose after reading this?”"
          ]
        ]
      ]
    }
  }
];