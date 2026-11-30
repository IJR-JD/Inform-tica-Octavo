# Excel Enterprise 3D · TI8 V2

Public game: https://ijr-jd.github.io/Inform-tica-Octavo/excel-enterprise-3d/

The editable workbook is on the left and the Three.js industrial simulation on the right. Work in the Operations, Sales and Finance tabs. Edit column B; column C recalculates immediately. Apply decisions to commit the current sheet to the room. Download exports the current draft, retaining formulas; Open XLSX imports the matching sheet into the draft; Apply commits. Both paths use the same validation. B accepts integer results within limits, arithmetic, parentheses, local B references. Not a general-purpose spreadsheet engine. In XLSX, A identifies the parameter, B is input, C is the formula result, D is the limit, E and F document units and rules.

One hypothetical turn: capacity=min(machines*20,workers*10,materials). Planned cost=machines*700+workers*wage+materials*15. If budget is insufficient, production, sales and actual cost are zero; otherwise costs are committed, sales=min(produced,demand), stock=produced-sold, raw stock=materials-produced, profit=revenue-costs, cash=budget-costs+revenue. No accumulation across revisions. Machine/worker objects represent installed resources; active counts track funded output, moving products on conveyor represent throughput; crates represent up to 10 units, each truck up to 20. Click an object to inspect. Camera supports drag, zoom, top and reset.

Local mode synchronizes same-browser tabs. Experimental P2P host/guest requires network connectivity and a unique room code; host stays online. No official grades, no personal data. New storage namespace V2 isolates previous incompatible saves. Public Chromium smoke tests and screenshots: tests/excel-enterprise-smoke.mjs and deployment workflow. 
