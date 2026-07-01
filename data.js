// Auto-generated from Checklist.xml
const XML_DATA = `<?xml version="1.0" encoding="UTF-8"?>
<section1>
  <title>PRELIM CKPT PREP</title>
  <item>
    <check>ENG MASTER 1+2</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>NORM</criterion>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion_unchecked>CHECK DOWN</criterion_unchecked>
    <criterion_checked>DOWN</criterion_checked>
  </item>
  <item>
    <check>WIPERS</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>BAT 1+2</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>BAT 1+2 VOLTAGE</check>
    <criterion_unchecked>CHECK ABOVE 25.5V</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <condition_na>
	<text>ONE OR MORE BATTERIES BELOW 25.5V</text>
	<item>
      <check>BAT 1+2</check>
      <criterion>AUTO</criterion>
    </item>
	<item>
      <check>EXT PWR</check>
      <criterion>ON</criterion>
    </item>
	<item>
	  <condition>AFTER 20 MINUTES</condition>
	</item>
	<item>
      <check>BAT 1+2</check>
      <criterion>OFF</criterion>
    </item>
	<item>
      <check>BAT 1+2 VOLTAGE</check>
      <criterion_unchecked>CHECK ABOVE 25.5V</criterion_unchecked>
      <criterion_checked>CHECKED</criterion_checked>
    </item>
	</condition_na>
  </item>
  <item>
    <condition_na>
	<text>BOTH BATTERIES ABOVE 25.5V</text>
	<item>
      <check>BAT 1+2</check>
      <criterion>AUTO</criterion>
    </item>
	</condition_na>
  </item>
  <item>
    <check>EXT PWR</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <condition_na>
	<text>IF STARTING APU NOW</text>
	<item>
      <check>APU FIRE P/B</check>
      <criterion>IN AND GUARDED</criterion>
    </item>
	<item>
      <check>APU AGENT LT</check>
      <criterion>OUT</criterion>
    </item>
	<item>
      <check>APU FIRE TEST</check>
      <criterion>PRESS</criterion>
    </item>
	<item>
      <check>APU MASTER</check>
      <criterion>ON</criterion>
    </item>
	<item>
      <check>APU START</check>
      <criterion>ON</criterion>
    </item>
	<item>
	  <condition>WHEN APU AVAIL</condition>
	</item>
	<item>
      <check>EXT PWR</check>
      <criterion>AS RQRD</criterion>
    </item>
	</condition_na>
  </item>
  <item>
    <check>COCKPIT LIGHTS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>PARKING BRAKE</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>ACCU AND BRAKE PRESS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>Y ELEC PUMP</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>CHOCKS</check>
    <criterion_unchecked>CHECK IN PLACE</criterion_unchecked>
    <criterion_checked>IN PLACE</criterion_checked>
  </item>
  <item>
    <check>PARKING BRAKE</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>BRAKE PEDALS</check>
    <criterion_unchecked>PRESS</criterion_unchecked>
    <criterion_checked>PRESSED</criterion_checked>
  </item>
  <item>
    <check>BRAKE PRESS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>BRAKE PEDALS</check>
    <criterion_unchecked>RELEASE</criterion_unchecked>
    <criterion_checked>RELEASED</criterion_checked>
  </item>
  <item>
    <check>PARKING BRAKE</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion_unchecked>CHECK POSITION</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>SPEED BRAKE</check>
    <criterion_unchecked>CHECK RETRACTED DISARMED</criterion_unchecked>
    <criterion_checked>RETRACTED DISARMED</criterion_checked>
  </item>
  <item>
    <check>PROBE WINDOW HEAT</check>
    <criterion_unchecked>CHECK AUTO</criterion_unchecked>
    <criterion_checked>AUTO</criterion_checked>
  </item>
  <item>
	<condition>IF APU AVAIL</condition>
  </item>
  <item>
    <check>APU BLEED</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>AIR COND PANEL</check>
    <criterion>ALL WHITE LIGHTS OFF</criterion>
  </item>
  <item>
    <check>CROSS BLEED</check>
    <criterion>AUTO</criterion>
  </item>
  <item>
    <check>ZONE TEMP SEL</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ELEC PANEL</check>
    <criterion>NO AMBER (EXCEPT GEN FAULT)</criterion>
  </item>
  <item>
    <check>VENT PANEL</check>
    <criterion>ALL WHITE LIGHTS OFF</criterion>
  </item>
  <item>
    <check>ECAM RECALL</check>
    <criterion_unchecked>PRESS 3S</criterion_unchecked>
    <criterion_checked>DONE</criterion_checked>
  </item>
  <item>
    <check>ECAM OXY PRESS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ECAM HYD QTY</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ECAM ENG OIL QTY</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>C/B PANELS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
</section1>
<section2>
  <title>CKPT PREPARATION</title>
  <item>
    <check>OVHD PANEL ALL WHITE LIGHTS</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>RCDR GND CTL</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>CVR TEST</check>
    <criterion_unchecked>PRESS AND RELEASE</criterion_unchecked>
    <criterion_checked>DONE</criterion_checked>
  </item>
  <item>
    <check>EVAC PURS/CAPT SWITCH</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ADIRU MODE SEL 1, 2, 3</check>
    <criterion>NAV</criterion>
  </item>
  <item>
    <check>EXTERIOR LIGHT</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>NO SMOKING</check>
    <criterion>AUTO</criterion>
  </item>
  <item>
    <check>EMER EXIT LT</check>
    <criterion>ARM</criterion>
  </item>
  <item>
    <check>CABIN PRESS LDG ELEV</check>
    <criterion>AUTO</criterion>
  </item>
  <item>
    <check>PACK FLOW</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ECAM ELEC PAGE</check>
    <criterion_unchecked>CALL</criterion_unchecked>
    <criterion_checked>SELECTED</criterion_checked>
  </item>
  <item>
    <check>BAT 1+2</check>
    <criterion_unchecked>OFF THEN ON</criterion_unchecked>
    <criterion_checked>OFF THEN ON</criterion_checked>
  </item>
  <item>
    <check>BAT 1+2 CURRENT</check>
    <criterion_unchecked>LESS THAN 60A AFTER 10S</criterion_unchecked>
    <criterion_checked>LESS THAN 60A AFTER 10S</criterion_checked>
  </item>
  <item>
    <check>ENG 1+2 FIRE P/B</check>
    <criterion>IN AND GUARDED</criterion>
  </item>
  <item>
    <check>ENG 1+2 AGENT 1 AND AGENT 2 LT</check>
    <criterion>OUT</criterion>
  </item>
  <item>
    <check>ENG 1 FIRE TEST</check>
    <criterion>PRESS</criterion>
  </item>
  <item>
    <check>ENG 2 FIRE TEST</check>
    <criterion>PRESS</criterion>
  </item>
  <item>
    <check>AUDIO SWITCH</check>
    <criterion>NORM</criterion>
  </item>
  <item>
    <check>ACP 3 PA LISTEN</check>
    <criterion_unchecked>SELECT</criterion_unchecked>
    <criterion_checked>SELECTED</criterion_checked>
  </item>
  <item>
    <check>STBY INST</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>CLOCK</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>A/SKID NW STRG</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>MAINTENANCE PANEL</check>
    <criterion>ALL LIGHTS OUT</criterion>
  </item>
  <item>
    <check>SWITCHING PANEL</check>
    <criterion>NORM</criterion>
  </item>
  <item>
    <check>THRUST LEVERS</check>
    <criterion_unchecked>CHECK IDLE</criterion_unchecked>
    <criterion_checked>IDLE</criterion_checked>
  </item>
  <item>
    <check>ENG 1+2 MASTER</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion_unchecked>CHECK NORM</criterion_unchecked>
    <criterion_checked>NORM</criterion_checked>
  </item>
  <item>
    <check>PARK BRAKE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>GRAVTY GEAR EXT</check>
    <criterion_unchecked>CHECK STOWED</criterion_unchecked>
    <criterion_checked>STOWED</criterion_checked>
  </item>
  <item>
    <check>ATC/XPDR</check>
    <criterion>SYS 1/STBY</criterion>
  </item>
  <item>
    <check>RMP 1,2,3</check>
    <criterion_unchecked>CHECK ON</criterion_unchecked>
    <criterion_checked>ON</criterion_checked>
  </item>
  <item>
    <check>RMP 1,2,3 NAV LIGHT</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>RMP 1,2,3 SEL LIGHT</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>COM FREQ</check>
    <criterion_unchecked>TUNE</criterion_unchecked>
    <criterion_checked>TUNED</criterion_checked>
  </item>
  <item>
    <check>FMS</check>
    <criterion_unchecked>PREPARE</criterion_unchecked>
    <criterion_checked>PREPARED</criterion_checked>
  </item>
  <item>
    <condition>WHEN FMS PREPARED</condition>
  </item>
  <item>
    <check>BARO REFERENCE</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>FD</check>
    <criterion_unchecked>CHECK ON</criterion_unchecked>
    <criterion_checked>ON</criterion_checked>
  </item>
  <item>
    <check>LS/ILS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ND MODE+RANGE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>VOR/ADF SEL</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>FCU</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>OXYGEN CREW SUPPLY</check>
    <criterion_unchecked>CHECK ON</criterion_unchecked>
    <criterion_checked>ON</criterion_checked>
  </item>
  <item>
    <check>OXYGEN MASK</check>
    <criterion_unchecked>TEST</criterion_unchecked>
    <criterion_checked>TESTED</criterion_checked>
  </item>
  <item>
    <check>PFD/ND BRT</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>LOUDSPEAKER</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>PFD</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ND</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>WX RADAR SYS</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>WX RADAR PWS</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>ECAM STS</check>
    <criterion_unchecked>PRESS</criterion_unchecked>
    <criterion_checked>DONE</criterion_checked>
  </item>
  <item>
    <check>ECAM PRESS</check>
    <criterion_unchecked>CHECK LDG ELEV AUTO</criterion_unchecked>
    <criterion_checked>LDG ELEV AUTO</criterion_checked>
  </item>
   <item>
    <check>FMS AIRFIELD DATA</check>
    <criterion_unchecked>CONFIRM</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>IRS ALIGN</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>GROSS WEIGHT INSERTION</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>TO DATA</check>
    <criterion_unchecked>COMPUTE/CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FPLN A+B PAGES</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ATC CODE</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>FUEL QTY</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>TAKEOFF BRIEFING</check>
    <criterion_unchecked>PERFORM</criterion_unchecked>
    <criterion_checked>PERFORMED</criterion_checked>
  </item>
 </section2>
 <section3>
  <title>BEFORE PUSHBACK/START</title>
  <item>
    <check>LOADSHEET</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>TAKEOFF DATA</check>
    <criterion_unchecked>CHECK/REVISE</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>MCDU</check>
    <criterion>IN TO CONFIG</criterion>
  </item>
  <item>
    <condition_na>
	<text>IF APU NOT AVAIL</text>
	<item>
      <check>APU FIRE P/B</check>
      <criterion>IN AND GUARDED</criterion>
    </item>
	<item>
      <check>APU AGENT LT</check>
      <criterion>OUT</criterion>
    </item>
	<item>
      <check>APU FIRE TEST</check>
      <criterion>PRESS</criterion>
    </item>
	<item>
      <check>APU MASTER</check>
      <criterion>ON</criterion>
    </item>
	<item>
      <check>APU START</check>
      <criterion>ON</criterion>
    </item>
	<item>
	  <condition>WHEN APU AVAIL</condition>
	</item>
	<item>
      <check>EXT PWR</check>
      <criterion>OFF</criterion>
    </item>
	<item>
      <check>APU BLEED</check>
      <criterion>ON</criterion>
    </item>
	</condition_na>
  </item>
  <item>
    <check>EXT PWR</check>
    <criterion_unchecked>CHECK OFF</criterion_unchecked>
    <criterion_checked>OFF</criterion_checked>
  </item>
  <item>
    <check>PUSHBACK/STARTUP CLEARANCE</check>
    <criterion_unchecked>OBTAIN</criterion_unchecked>
    <criterion_checked>OBTAINED</criterion_checked>
  </item>
  <item>
    <check>NW STRG DISC</check>
    <criterion_unchecked>CHECK AS RQRD</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>WINDOWS AND DOORS</check>
    <criterion_unchecked>CHECK CLOSED</criterion_unchecked>
    <criterion_checked>CLOSED</criterion_checked>
  </item>
  <item>
    <check>BEACON</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>THR LEVERS</check>
    <criterion>IDLE</criterion>
  </item>
  <item>
    <check>PARK BRK ACCU PRESS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>PARK BRK</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ATC</check>
    <criterion>XPDR</criterion>
  </item>
 </section3>
 <section4>
  <title>ENGINE START</title>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>IGN/START</criterion>
  </item>
  <item>
    <check>ENG 2 START</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>ENG MASTER 2</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>ENG IDLE PARAMETERS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ENG 1 START</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>ENG MASTER 1</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>ENG IDLE PARAMETERS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
 </section4>
 <section5>
  <title>AFTER START</title>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>NORM</criterion>
  </item>
  <item>
    <check>APU BLEED</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion>ARM</criterion>
  </item>
  <item>
    <check>RUD TRIM</check>
    <criterion>ZERO</criterion>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>PITCH TRIM</check>
    <criterion>SET</criterion>
  </item>
   <item>
    <check>ECAM STATUS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ENG ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>WING ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>APU MASTER (IF APU NOT RQRD)</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ECAM DOOR ALL SLIDES ARMED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>N/W STEER DISC MEMO</check>
    <criterion_unchecked>CHECK NOT DISPLAYED</criterion_unchecked>
    <criterion_checked>NOT DISPLAYED</criterion_checked>
  </item>
  <item>
    <check>CLEAR TO DISCONNECT</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
</section5>
<section6>
  <title>TAXI</title>
  <item>
    <check>TAXI CLEARANCE</check>
    <criterion_unchecked>OBTAIN</criterion_unchecked>
    <criterion_checked>OBTAINED</criterion_checked>
  </item>
  <item>
    <check>NOSE LT</check>
    <criterion>TAXI</criterion>
  </item>
  <item>
    <check>PARK BRK</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ELAPSED TIME</check>
    <criterion>RUN</criterion>
  </item>
  <item>
    <check>THR LEVERS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>BRAKES</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FLIGHT CONTROLS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ATC CLEARANCE</check>
    <criterion_unchecked>CONFIRM</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>TO DATA</check>
    <criterion_unchecked>REVISE/CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FCU ALT</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>FCU HDG</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>WX PWS</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>ATC/TCAS CODE/MODE</check>
    <criterion>SET FOR TO</criterion>
  </item>
  <item>
    <check>TERR ON ND</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion>MAX</criterion>
  </item>
  <item>
    <check>TO CONFIG</check>
    <criterion_unchecked>TEST</criterion_unchecked>
    <criterion_checked>TESTED</criterion_checked>
  </item>
  <item>
    <check>TO MEMO</check>
    <criterion_unchecked>CHECK NO BLUE</criterion_unchecked>
    <criterion_checked>NO BLUE</criterion_checked>
  </item>
  <item>
    <check>CABIN REPORT</check>
    <criterion_unchecked>RECEIVE</criterion_unchecked>
    <criterion_checked>RECEIVED</criterion_checked>
  </item>
</section6>
<section7>
  <title>BEFORE TAKEOFF</title>
  <item>
    <check>BRAKE TEMP</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>TAKEOFF OR LINEUP CLEARANCE</check>
    <criterion_unchecked>OBTAIN</criterion_unchecked>
    <criterion_checked>OBTAINED</criterion_checked>
  </item>
  <item>
    <check>APPROACH PATH CLEAR OF TRAFFIC</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>CABIN CREW</check>
    <criterion_unchecked>ADVISE</criterion_unchecked>
    <criterion_checked>ADVISED</criterion_checked>
  </item>
   <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>TCAS</check>
    <criterion>TA OR TA/RA</criterion>
  </item>
  <item>
    <check>PACK 1 AND 2</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>EXT LIGHTS</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>SLIDING TABLE</check>
    <criterion_unchecked>STOW</criterion_unchecked>
    <criterion_checked>STOWED</criterion_checked>
  </item>
</section7>
<section8>
  <title>TAKEOFF</title>
  <item>
    <check>TAKEOFF CLEARANCE</check>
    <criterion_unchecked>OBTAIN</criterion_unchecked>
    <criterion_checked>OBTAINED</criterion_checked>
  </item>
  <item>
    <check>TAKEOFF</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>BRAKES</check>
    <criterion_unchecked>RELEASE</criterion_unchecked>
    <criterion_checked>RELEASED</criterion_checked>
  </item>
  <item>
    <check>THR LEVERS</check>
    <criterion>FLEX OR TOGA</criterion>
  </item>
  <item>
    <check>CHRONO</check>
    <criterion_unchecked>START</criterion_unchecked>
    <criterion_checked>STARTED</criterion_checked>
  </item>
  <item>
    <check>DIRECTIONAL CTRL</check>
    <criterion>USE RUDDER</criterion>
  </item>
  <item>
    <check>FMA</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>BELOW 80 KTS</condition>
  </item>
  <item>
    <check>TAKEOFF N1/EPR</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>THRUST SET</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>PFD/ND/EWD</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition>AT 100 KTS</condition>
  </item>
  <item>
    <check>ONE HUNDRED KNOTS</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>AT V1</condition>
  </item>
  <item>
    <check>V1</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>AT VR</condition>
  </item>
  <item>
    <check>ROTATE</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>ROTATION</check>
    <criterion>PERFORM</criterion>
  </item>
  <item>
	<condition>WHEN POSITIVE CLIMB</condition>
  </item>
  <item>
    <check>POSITIVE CLIMB</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion>UP</criterion>
  </item>
  <item>
    <check>AP</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition>AT THR RED ALT</condition>
  </item>
  <item>
    <check>THR LEVERS</check>
    <criterion>CL</criterion>
  </item>
  <item>
    <check>PACK 1 AND 2</check>
    <criterion>ON</criterion>
  </item>
  <item>
	<condition>AT F SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>1</criterion>
  </item>
  <item>
	<condition>AT S SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>0</criterion>
  </item>
  <item>
    <check>GND SPOILER</check>
    <criterion>DISARM</criterion>
  </item>
  <item>
    <check>EXT LIGHTS</check>
    <criterion>SET</criterion>
  </item>
</section8>
<section9>
  <title>AFTER TAKEOFF</title>
  <item>
    <check>APU BLEED</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>APU MASTER</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>TCAS</check>
    <criterion>TA/RA</criterion>
  </item>
  <item>
    <check>ANTI ICE PROTECTION</check>
    <criterion>AS RQRD</criterion>
  </item>
</section9>
<section10>
  <title>CLIMB</title>
  <item>
    <check>MCDU PF</check>
    <criterion>PERF CLB</criterion>
  </item>
  <item>
    <check>MCDU PM</check>
    <criterion>F-PLN</criterion>
  </item>
  <item>
    <check>FCU/FMGS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition>AT TRANS ALT</condition>
  </item>
  <item>
    <check>BARO REF</check>
    <criterion_unchecked>SET STD/X-CHECK</criterion_unchecked>
    <criterion_checked>STD</criterion_checked>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ENG ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition>AT 10000FT</condition>
  </item>
  <item>
    <check>LAND LT</check>
    <criterion>RETRACT/OFF</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>EFIS OPTIONS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>ECAM MEMO</check>
    <criterion_unchecked>REVIEW</criterion_unchecked>
    <criterion_checked>REVIEWED</criterion_checked>
  </item>
  <item>
    <check>NAVAIDS</check>
    <criterion_unchecked>CLEAR MAN TUNED</criterion_unchecked>
    <criterion_checked>CLEARED</criterion_checked>
  </item>
  <item>
    <check>SEC F-PLN</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>OPT/MAX ALT</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
</section10>
<section11>
  <title>CRUISE</title>
  <item>
    <check>ECAM MEMO</check>
    <criterion_unchecked>REVIEW</criterion_unchecked>
    <criterion_checked>REVIEWED</criterion_checked>
  </item>
  <item>
    <check>ECAM SYS PAGES</check>
    <criterion_unchecked>REVIEW</criterion_unchecked>
    <criterion_checked>REVIEWED</criterion_checked>
  </item>
  <item>
    <check>FLIGHT PROGRESS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FUEL</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITORED</criterion_checked>
  </item>
  <item>
    <check>NAV ACCURACY</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITORED</criterion_checked>
  </item>
  <item>
    <check>STEP FLT LEVEL</check>
    <criterion>AS APPROPRIATE</criterion>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>AS APPROPRIATE</criterion>
  </item>
  <item>
    <check>CABIN TEMP</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITORED</criterion_checked>
  </item>
</section11>
<section12>
  <title>DESCENT PREPARATION</title>
  <item>
    <check>WX AND LDG INFO</check>
    <criterion_unchecked>OBTAIN</criterion_unchecked>
    <criterion_checked>OBTAINED</criterion_checked>
  </item>
   <item>
    <check>LDG CONDITIONS</check>
    <criterion_unchecked>CONFIRM/COMPUTE</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>FMS PREPARATION</check>
    <criterion_unchecked>CHECK/ADJUST</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>GPWS LDG FLAP 3</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>LDG ELEV</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>APPR BRIEFING</check>
    <criterion_unchecked>PERFORM</criterion_unchecked>
    <criterion_checked>PERFORMED</criterion_checked>
  </item>
  <item>
    <check>TERR ON ND</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>AS APPROPRIATE</criterion>
  </item>
  <item>
    <check>ENG ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>WING ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>DESCENT CLEARANCE</check>
    <criterion_unchecked>OBTAIN</criterion_unchecked>
    <criterion_checked>OBTAINED</criterion_checked>
  </item>
  <item>
    <check>FCU ALT</check>
    <criterion_unchecked>SET CLEARED ALT</criterion_unchecked>
    <criterion_checked>CLEARED ALT SET</criterion_checked>
  </item>
</section12>
<section13>
  <title>DESCENT</title>
  <item>
    <check>DESCENT</check>
    <criterion_unchecked>INITIATE</criterion_unchecked>
    <criterion_checked>INITIATED</criterion_checked>
  </item>
  <item>
    <check>MCDU PF</check>
    <criterion>PROG/PERF DES</criterion>
  </item>
  <item>
    <check>MCDU PM</check>
    <criterion>F-PLN</criterion>
  </item>
  <item>
    <check>DESCENT</check>
    <criterion_unchecked>MONITOR/ADJUST</criterion_unchecked>
    <criterion_checked>MONITORED</criterion_checked>
  </item>
  <item>
	<condition>WHEN APPROACHING TRANS ALT</condition>
  </item>
  <item>
    <check>BARO REF</check>
    <criterion_unchecked>SET/X-CHECK</criterion_unchecked>
    <criterion_checked>QNH</criterion_checked>
  </item>
  <item>
    <check>ECAM STATUS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
	<condition>AT 10000FT</condition>
  </item>
  <item>
    <check>LAND LT</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>EFIS OPTIONS</check>
    <criterion>CSTR</criterion>
  </item>
  <item>
    <check>LS/ILS</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>RADIO NAV</check>
    <criterion_unchecked>SELECT/IDENT</criterion_unchecked>
    <criterion_checked>SELECTED</criterion_checked>
  </item>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition_na>
	<text>IF GPS PRIMARY LOST</text>
      <item>
        <check>NAV ACCURACY</check>
        <criterion_unchecked>CHECK</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
    </condition_na>
  </item>
</section13>
<section14>
  <title>ILS APPROACH</title>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>ON</criterion>
  </item>
  <item>
	<condition>LATEST 15NM FROM TD</condition>
  </item>
  <item>
    <check>APPR PHASE</check>
    <criterion_unchecked>CHECK/ACTIVATE</criterion_unchecked>
    <criterion_checked>ACTIVE</criterion_checked>
  </item>
  <item>
    <check>VERTICAL PATH</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITOR</criterion_checked>
  </item>
  <item>
    <check>MANAGED SPEED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>SPEEDBRAKES</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition_na>
	<text>IF GPS PRIMARY LOST</text>
      <item>
        <check>NAV ACCURACY</check>
        <criterion_unchecked>MONITOR</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
    </condition_na>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>AS APPROPRIATE</criterion>
  </item>
  <item>
    <check>FCU APPR BUTTON</check>
    <criterion_unchecked>PRESS</criterion_unchecked>
    <criterion_checked>PRESSED</criterion_checked>
  </item>
  <item>
    <check>AP 1+2</check>
    <criterion_unchecked>ENGAGE</criterion_unchecked>
    <criterion_checked>ENGAGED</criterion_checked>
  </item>
  <item>
    <check>LOC AND G/S MODE</check>
    <criterion_unchecked>CHECK ARMED</criterion_unchecked>
    <criterion_checked>ARMED</criterion_checked>
  </item>
  <item>
	<condition>AT GREEN DOT SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>1</criterion>
  </item>
  <item>
    <check>TCAS</check>
    <criterion>TA OR TA/RA</criterion>
  </item>
  <item>
    <check>FMA</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>LOC CAPTURE</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
    <check>LOC*</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>G/S CAPTURE</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition_na>
	<text>IF ABOVE G/S</text>
      <item>
        <check>V/S MODE</check>
        <criterion_unchecked>SELECT</criterion_unchecked>
        <criterion_checked>SELECTED</criterion_checked>
      </item>
	  <item>
        <check>FCU ALT</check>
        <criterion>SET ABOVE A/C ALT</criterion>
      </item>
    </condition_na>
  </item>
  <item>
    <check>GS*</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>GO-AROUND ALT</check>
    <criterion>SET ON FCU</criterion>
  </item>
  <item>
	<condition>AT 2000FT AGL (MINIMUM)</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>2</criterion>
  </item>
  <item>
	<condition>WHEN FLAPS AT 2</condition>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion>DOWN</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion_unchecked>ARM</criterion_unchecked>
    <criterion_checked>ARMED</criterion_checked>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion_unchecked>CONFIRM</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>GEAR DOWN</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>WHEN L/G DOWN</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>3</criterion>
  </item>
  <item>
    <check>ECAM WHEEL PAGE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>FULL</criterion>
  </item>
  <item>
    <check>SPEED TARGET</check>
    <criterion_unchecked>CHECK/SET</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>A/THR</check>
    <criterion_unchecked>CHECK SPD OR OFF</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>WING ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SLIDING TABLE</check>
    <criterion>STOW</criterion>
  </item>
  <item>
    <check>LDG MEMO</check>
    <criterion_unchecked>CHECK NO BLUE</criterion_unchecked>
    <criterion_checked>NO BLUE</criterion_checked>
  </item>
  <item>
    <check>CABIN CREW</check>
    <criterion_unchecked>ADVISE</criterion_unchecked>
    <criterion_checked>ADVISED</criterion_checked>
  </item>
  <item>
    <check>FLIGHT PARAMETERS</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition>AT DH+100FT (OR MDA/MDH+100FT)</condition>
  </item>
  <item>
    <check>ONE HUNDRED ABOVE</check>
    <criterion_unchecked>MONITOR/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>AT DH (OR MDA/MDH)</condition>
  </item>
  <item>
    <check>MINIMUM</check>
    <criterion_unchecked>MONITOR/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>CONTINUE OR GO-AROUND</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
</section14>
<section15>
  <title>NON PRECISION APPROACH</title>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>ON</criterion>
  </item>
  <item>
	<condition>LATEST 15NM FROM TD</condition>
  </item>
  <item>
    <check>APPR PHASE</check>
    <criterion_unchecked>CHECK/ACTIVATE</criterion_unchecked>
    <criterion_checked>ACTIVE</criterion_checked>
  </item>
  <item>
    <check>VERTICAL PATH</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITOR</criterion_checked>
  </item>
  <item>
    <check>MANAGED SPEED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>SPEEDBRAKES</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition_na>
	<text>IF GPS PRIMARY LOST</text>
      <item>
        <check>NAV ACCURACY</check>
        <criterion_unchecked>MONITOR</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
    </condition_na>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>AS APPROPRIATE</criterion>
  </item>
  <item>
	<condition_na>
	<text>FOR RNAV APPROACH</text>
      <item>
        <check>RNP VALUE</check>
        <criterion_unchecked>CHECK/ENTER</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
	  <item>
        <check>HIGH ACCURACY</check>
        <criterion_unchecked>CHECK</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
    </condition_na>
  </item>
  <item>
	<condition_na>
	  <text>FOR MANAGED VERT GUIDANCE</text>
      <item>
        <check>FCU APPR BUTTON</check>
        <criterion_unchecked>PRESS</criterion_unchecked>
        <criterion_checked>PRESSED</criterion_checked>
      </item>
      <item>
        <check>FMA</check>
        <criterion_unchecked>CHECK</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
    </condition_na>
  </item>
  <item>
	<condition>AT GREEN DOT SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>1</criterion>
  </item>
  <item>
    <check>TCAS</check>
    <criterion>TA OR TA/RA</criterion>
  </item>
  <item>
    <check>ND MODE/RANGE</check>
    <criterion_unchecked>SELECT</criterion_unchecked>
    <criterion_checked>SELECTED</criterion_checked>
  </item>
  <item>
	<condition>AT S SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>2</criterion>
  </item>
  <item>
	<condition>WHEN FLAPS AT 2</condition>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion>DOWN</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion_unchecked>ARM</criterion_unchecked>
    <criterion_checked>ARMED</criterion_checked>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion_unchecked>CONFIRM</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>GEAR DOWN</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>WHEN L/G DOWN</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>3</criterion>
  </item>
  <item>
    <check>ECAM WHEEL PAGE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>FULL</criterion>
  </item>
  <item>
	<condition_na>
	  <text>MANAGED VERT GUIDANCE</text>
	  <item>
	    <condition>AFTER FAF</condition>
      </item>
      <item>
        <check>FINAL APP MODE</check>
        <criterion_unchecked>CHECK</criterion_unchecked>
        <criterion_checked>CHECKED</criterion_checked>
      </item>
	  <item>
        <check>GO-AROUND ALT</check>
        <criterion>SET ON FCU</criterion>
      </item>
      <item>
        <check>POSITION/FLIGHT PATH</check>
        <criterion>MONITOR</criterion>
      </item>
    </condition_na>
  </item>
  <item>
	<condition_na>
	  <text>SELECTED VERT GUIDANCE</text>
	  <item>
	    <condition>AT FAF</condition>
      </item>
      <item>
        <check>FPA FOR FINAL APP</check>
        <criterion_unchecked>SET ON FCU</criterion_unchecked>
        <criterion_checked>SET</criterion_checked>
      </item>
	  <item>
        <check>GO-AROUND ALT</check>
        <criterion>SET ON FCU</criterion>
      </item>
      <item>
        <check>POSITION/FLIGHT PATH</check>
        <criterion>MONITOR/ADJUST</criterion>
      </item>
    </condition_na>
  </item>
  <item>
    <check>SPEED TARGET</check>
    <criterion_unchecked>CHECK/SET</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>A/THR</check>
    <criterion_unchecked>CHECK SPD OR OFF</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>WING ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SLIDING TABLE</check>
    <criterion>STOW</criterion>
  </item>
  <item>
    <check>LDG MEMO</check>
    <criterion_unchecked>CHECK NO BLUE</criterion_unchecked>
    <criterion_checked>NO BLUE</criterion_checked>
  </item>
  <item>
    <check>CABIN CREW</check>
    <criterion_unchecked>ADVISE</criterion_unchecked>
    <criterion_checked>ADVISED</criterion_checked>
  </item>
  <item>
    <check>FLIGHT PARAMETERS</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition>AT MDA/MDH+100FT</condition>
  </item>
  <item>
    <check>ONE HUNDRED ABOVE</check>
    <criterion_unchecked>MONITOR/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>AT MDA/MDH</condition>
  </item>
  <item>
    <check>MINIMUM</check>
    <criterion_unchecked>MONITOR/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition_na>
	  <text>GROUND REF VISIBLE</text>
      <item>
        <check>CONTINUE</check>
        <criterion_unchecked>ANNOUNCE</criterion_unchecked>
        <criterion_checked>ANNOUNCED</criterion_checked>
      </item>
	  <item>
        <check>AP</check>
        <criterion>OFF</criterion>
      </item>
      <item>
        <check>FD</check>
        <criterion>OFF</criterion>
      </item>
	  <item>
        <check>TRK/FPA</check>
        <criterion_unchecked>SELECT</criterion_unchecked>
        <criterion_checked>SELECTED</criterion_checked>
      </item>
    </condition_na>
  </item>
  <item>
	<condition_na>
	  <text>GROUND REF NOT VISIBLE</text>
      <item>
        <check>GO-AROUND</check>
        <criterion_unchecked>ANNOUNCE</criterion_unchecked>
        <criterion_checked>ANNOUNCED</criterion_checked>
      </item>
	  <item>
        <check>GO AROUND</check>
        <criterion>PERFORM</criterion>
      </item>
    </condition_na>
  </item>
</section15>
<section16>
  <title>VISUAL APPROACH</title>
   <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>ON</criterion>
  </item>
  <item>
	<condition>ABEAM RUNWAY</condition>
  </item>
  <item>
    <check>APPR PHASE</check>
    <criterion_unchecked>MANUALLY ACTIVATE</criterion_unchecked>
    <criterion_checked>ACTIVE</criterion_checked>
  </item>
  <item>
    <check>FD</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>TRK/FPA</check>
    <criterion_unchecked>SELECT</criterion_unchecked>
    <criterion_checked>SELECTED</criterion_checked>
  </item>
  <item>
    <check>GO-AROUND ALT</check>
    <criterion>SET ON FCU</criterion>
  </item>
  <item>
    <check>TCAS</check>
    <criterion>TA OR TA/RA</criterion>
  </item>
  <item>
    <check>ALTITUDE 1500FT AAL</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>MANAGED SPEED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
	<condition>AT GREEN DOT SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>1</criterion>
  </item>
  <item>
	<condition>ABEAM THRESHOLD</condition>
  </item>
  <item>
    <check>TIMER</check>
    <criterion>START</criterion>
  </item>
  <item>
	<condition>45S+-1S/1KT OF WIND</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>2</criterion>
  </item>
  <item>
    <check>TURN TO BASE</check>
    <criterion>INITIATE</criterion>
  </item>
  <item>
	<condition>WHEN FLAPS AT 2</condition>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion>DOWN</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion_unchecked>ARM</criterion_unchecked>
    <criterion_checked>ARMED</criterion_checked>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion_unchecked>CONFIRM</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>GEAR DOWN</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>WHEN L/G DOWN</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>3</criterion>
  </item>
  <item>
    <check>ECAM WHEEL PAGE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>FULL</criterion>
  </item>
  <item>
    <check>SPEED TARGET</check>
    <criterion_unchecked>CHECK/SET</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>A/THR</check>
    <criterion_unchecked>CHECK SPD OR OFF</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>WING ANTI ICE</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>SLIDING TABLE</check>
    <criterion>STOW</criterion>
  </item>
  <item>
    <check>LDG MEMO</check>
    <criterion_unchecked>CHECK NO BLUE</criterion_unchecked>
    <criterion_checked>NO BLUE</criterion_checked>
  </item>
  <item>
    <check>CABIN CREW</check>
    <criterion_unchecked>ADVISE</criterion_unchecked>
    <criterion_checked>ADVISED</criterion_checked>
  </item>
  <item>
    <check>FLIGHT PARAMETERS</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition>AT 500FT RA</condition>
  </item>
  <item>
    <check>A/C STABILIZED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>CONTINUE OR GO-AROUND</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
</section16>
<section17>
  <title>PRECISION APPROACH</title>
   <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>GPS PRIMARY ON BOTH FMS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>GPS 1+2</check>
    <criterion_unchecked>CHECK BOTH IN NAV</criterion_unchecked>
    <criterion_checked>BOTH IN NAV</criterion_checked>
  </item>
  <item>
    <check>TERR ON ND</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition>LATEST 15NM FROM TD</condition>
  </item>
  <item>
    <check>APPR PHASE</check>
    <criterion_unchecked>CHECK/ACTIVATE</criterion_unchecked>
    <criterion_checked>ACTIVE</criterion_checked>
  </item>
  <item>
    <check>VERTICAL PATH</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITOR</criterion_checked>
  </item>
  <item>
    <check>MANAGED SPEED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>SPEEDBRAKES</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>AS APPROPRIATE</criterion>
  </item>
  <item>
    <check>BARO REF/ALTIMETER</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FD OR AP/FD</check>
    <criterion_unchecked>USE FOR APPROACH</criterion_unchecked>
    <criterion_checked>IN USE</criterion_checked>
  </item>
  <item>
    <check>L/DEV SCALE</check>
    <criterion_unchecked>CHECK DISPLAYED</criterion_unchecked>
    <criterion_checked>DISPLAYED</criterion_checked>
  </item>
  <item>
    <check>FCU APPR BUTTON</check>
    <criterion_unchecked>PRESS</criterion_unchecked>
    <criterion_checked>PRESSED</criterion_checked>
  </item>
  <item>
    <check>APP NAV MODE</check>
    <criterion_unchecked>CHECK ARMED OR ENGAGED</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FINAL MODE</check>
    <criterion_unchecked>CHECK ARMED</criterion_unchecked>
    <criterion_checked>ARMED</criterion_checked>
  </item>
  <item>
	<condition>AT GREEN DOT SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>1</criterion>
  </item>
  <item>
    <check>TCAS</check>
    <criterion>TA OR TA/RA</criterion>
  </item>
  <item>
    <check>ND MODE/RANGE</check>
    <criterion_unchecked>SELECT</criterion_unchecked>
    <criterion_checked>SELECTED</criterion_checked>
  </item>
  <item>
	<condition>AT S SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>2</criterion>
  </item>
  <item>
	<condition>WHEN FLAPS AT 2</condition>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion>DOWN</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion_unchecked>ARM</criterion_unchecked>
    <criterion_checked>ARMED</criterion_checked>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion_unchecked>CONFIRM</criterion_unchecked>
    <criterion_checked>CONFIRMED</criterion_checked>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>SET</criterion>
  </item>
  <item>
    <check>GEAR DOWN</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>WHEN L/G DOWN</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>3</criterion>
  </item>
  <item>
    <check>ECAM WHEEL PAGE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>FULL</criterion>
  </item>
  <item>
	<condition>AT FINAL DESCENT POINT</condition>
  </item>
  <item>
    <check>FINAL APP MODE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>GO-AROUND ALT</check>
    <criterion>SET ON FCU</criterion>
  </item>
  <item>
    <check>POSITION/FLIGHT PATH</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
    <check>SPEED TARGET</check>
    <criterion_unchecked>CHECK/SET</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>A/THR</check>
    <criterion_unchecked>CHECK SPD OR OFF</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>WING ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>SLIDING TABLE</check>
    <criterion>STOW</criterion>
  </item>
  <item>
    <check>LDG MEMO</check>
    <criterion_unchecked>CHECK NO BLUE</criterion_unchecked>
    <criterion_checked>NO BLUE</criterion_checked>
  </item>
  <item>
    <check>CABIN CREW</check>
    <criterion_unchecked>ADVISE</criterion_unchecked>
    <criterion_checked>ADVISED</criterion_checked>
  </item>
  <item>
    <check>FLIGHT PARAMETERS</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition>AT MDA/MDH+100FT</condition>
  </item>
  <item>
    <check>ONE HUNDRED ABOVE</check>
    <criterion_unchecked>MONITOR/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>AT MDA/MDH</condition>
  </item>
  <item>
    <check>MINIMUM</check>
    <criterion_unchecked>MONITOR/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition_na>
	  <text>GROUND REF VISIBLE</text>
      <item>
        <check>CONTINUE</check>
        <criterion_unchecked>ANNOUNCE</criterion_unchecked>
        <criterion_checked>ANNOUNCED</criterion_checked>
      </item>
    </condition_na>
  </item>
  <item>
	<condition_na>
	  <text>GROUND REF NOT VISIBLE</text>
      <item>
        <check>GO-AROUND</check>
        <criterion_unchecked>ANNOUNCE</criterion_unchecked>
        <criterion_checked>ANNOUNCED</criterion_checked>
      </item>
	  <item>
        <check>GO AROUND</check>
        <criterion>PERFORM</criterion>
      </item>
    </condition_na>
  </item>
</section17>
<section18>
  <title>MANUAL LANDING</title>
  <item>
	<condition>AT 30FT RA (IN STABLZED COND)</condition>
  </item>
  <item>
    <check>FLARE</check>
    <criterion_unchecked>PERFORM</criterion_unchecked>
    <criterion_checked>PERFORMED</criterion_checked>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>IDLE</criterion>
  </item>
  <item>
	<condition>AT TOUCH DOWN</condition>
  </item>
  <item>
    <check>DEROTATION</check>
    <criterion_unchecked>INITIATE</criterion_unchecked>
    <criterion_checked>COMPLETE</criterion_checked>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>REV MAX OR REV IDLE</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion_unchecked>CHECK/ANNOUNCE</criterion_unchecked>
    <criterion_checked>DEPLOYED</criterion_checked>
  </item>
  <item>
    <check>REVERSERS</check>
    <criterion_unchecked>CHECK/ANNOUNCE</criterion_unchecked>
    <criterion_checked>DEPLOYED</criterion_checked>
  </item>
  <item>
    <check>DIRECTIONAL CONTROL</check>
    <criterion>ENSURE</criterion>
  </item>
  <item>
    <check>BRAKES</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>DECELERATION</check>
    <criterion_unchecked>CHECK/ANNOUNCE</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
	<condition>AT 70KTS</condition>
  </item>
  <item>
    <check>SEVENTY KNOTS</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>REV IDLE</criterion>
  </item>
  <item>
	<condition>BEFORE 20KTS</condition>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion_unchecked>DISENGAGE</criterion_unchecked>
    <criterion_checked>DISENGAGED</criterion_checked>
  </item>
  <item>
	<condition>AT TAXI SPEED</condition>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>FWD IDLE</criterion>
  </item>
</section18>
<section19>
  <title>AUTOMATIC LANDING</title>
  <item>
	<condition>AT 350FT RA</condition>
  </item>
  <item>
    <check>LS COURSE ON PFD</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
	<condition>AT 40FT RA</condition>
  </item>
  <item>
    <check>FLARE MODE</check>
    <criterion_unchecked>CHECK ENGAGED/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ENGAGED</criterion_checked>
  </item>
  <item>
	<condition>AT 30FT RA</condition>
  </item>
  <item>
    <check>THRUST IDLE MODE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
	<condition>AT 10FT RA, CALLOUT RETARD</condition>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>IDLE</criterion>
  </item>
  <item>
    <check>LATERAL GUIDANCE</check>
    <criterion>MONITOR</criterion>
  </item>
  <item>
	<condition>AT TOUCH DOWN</condition>
  </item>
  <item>
    <check>ROLL OUT MODE</check>
    <criterion_unchecked>CHECK ENGAGED/ANNOUNCE</criterion_unchecked>
    <criterion_checked>ENGAGED</criterion_checked>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>REV MAX OR REV IDLE</criterion>
  </item>
  <item>
    <check>GROUND SPOILERS</check>
    <criterion_unchecked>CHECK/ANNOUNCE</criterion_unchecked>
    <criterion_checked>DEPLOYED</criterion_checked>
  </item>
  <item>
    <check>REVERSERS</check>
    <criterion_unchecked>CHECK/ANNOUNCE</criterion_unchecked>
    <criterion_checked>DEPLOYED</criterion_checked>
  </item>
  <item>
    <check>DIRECTIONAL CONTROL</check>
    <criterion>MONITOR/ENSURE</criterion>
  </item>
  <item>
    <check>BRAKES</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>DECELERATION</check>
    <criterion_unchecked>CHECK/ANNOUNCE</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
	<condition>AT 70KTS</condition>
  </item>
  <item>
    <check>SEVENTY KNOTS</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>REV IDLE</criterion>
  </item>
  <item>
	<condition>BEFORE 20KTS</condition>
  </item>
  <item>
    <check>AUTO BRK</check>
    <criterion_unchecked>DISENGAGE</criterion_unchecked>
    <criterion_checked>DISENGAGED</criterion_checked>
  </item>
  <item>
	<condition>AT TAXI SPEED</condition>
  </item>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>FWD IDLE</criterion>
  </item>
</section19>
<section20>
  <title>GO AROUND</title>
  <item>
    <check>ALL THRUST LEVERS</check>
    <criterion>TOGA</criterion>
  </item>
  <item>
    <check>ROTATION</check>
    <criterion_unchecked>PERFORM</criterion_unchecked>
    <criterion_checked>PERFORMED</criterion_checked>
  </item>
  <item>
    <check>GO AROUND - FLAPS</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion_unchecked>RETRACT 1 STEP</criterion_unchecked>
    <criterion_checked>RETRACTED 1 STEP</criterion_checked>
  </item>
  <item>
    <check>FMA</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
	<condition>WHEN POSITIVE CLIMB</condition>
  </item>
  <item>
    <check>POSITIVE CLIMB</check>
    <criterion_unchecked>ANNOUNCE</criterion_unchecked>
    <criterion_checked>ANNOUNCED</criterion_checked>
  </item>
  <item>
    <check>L/G LEVER</check>
    <criterion>UP</criterion>
  </item>
  <item>
    <check>AP</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>NAV OR HDG MODE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
	<condition>AT GA THR RED ALT</condition>
  </item>
  <item>
    <check>THR LEVERS</check>
    <criterion>CL</criterion>
  </item>
  <item>
	<condition>AT GA ACCEL ALT</condition>
  </item>
  <item>
    <check>SPEED</check>
    <criterion_unchecked>MONITOR</criterion_unchecked>
    <criterion_checked>MONITORED</criterion_checked>
  </item>
  <item>
	<condition>AT F SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>1</criterion>
  </item>
  <item>
	<condition>AT S SPEED</condition>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion>0</criterion>
  </item>
  <item>
    <check>GND SPLRS</check>
    <criterion_unchecked>DISARM</criterion_unchecked>
    <criterion_checked>DISARMED</criterion_checked>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>SET</criterion>
  </item>
</section20>
<section21>
  <title>AFTER LANDING</title>
  <item>
    <check>GRND SPLRS</check>
    <criterion_unchecked>DISARM</criterion_unchecked>
    <criterion_checked>DISARMED</criterion_checked>
  </item>
  <item>
    <check>LAND LT</check>
    <criterion>RETRACT/OFF</criterion>
  </item>
  <item>
    <check>STROBES</check>
    <criterion>AUTO</criterion>
  </item>
  <item>
    <check>WX RADAR</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>WX PWS</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ENG MODE SELECTOR</check>
    <criterion>NORM</criterion>
  </item>
  <item>
    <check>FLAPS</check>
    <criterion_unchecked>RETRACT</criterion_unchecked>
    <criterion_checked>RETRACTED</criterion_checked>
  </item>
  <item>
    <check>ATC/TCAS</check>
    <criterion>STBY</criterion>
  </item>
  <item>
    <check>ANTI ICE</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>BRAKE TEMP</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <condition>IF APU NEEDED</condition>
  </item>
  <item>
    <check>APU</check>
    <criterion_unchecked>START</criterion_unchecked>
    <criterion_checked>STARTED</criterion_checked>
  </item>
</section21>
<section22>
  <title>PARKING</title>
  <item>
    <check>PARKING BRAKE ACCU PRESS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>PARKING BRAKE</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>ANTI ICE</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>APU BLEED (IF APU AVAIL)</check>
    <criterion>ON</criterion>
  </item>
  <item>
    <check>ENG MASTER 1+2</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>SLIDES DISARMED</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>SEAT BELTS</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ELAPSED TIME</check>
    <criterion>STOP</criterion>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>FUEL PUMPS/CTR XFR VALVES</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ATC/TCAS</check>
    <criterion>STBY</criterion>
  </item>
  <item>
    <check>IRS PERFORMANCE</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>FUEL QUANTITY</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>ECAM STATUS</check>
    <criterion_unchecked>CHECK</criterion_unchecked>
    <criterion_checked>CHECKED</criterion_checked>
  </item>
  <item>
    <check>BRAKE FAN</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>PARKING BRAKE</check>
    <criterion>AS RQRD</criterion>
  </item>
   <item>
    <check>DISPLAY UNITS</check>
    <criterion_unchecked>DIM</criterion_unchecked>
    <criterion_checked>DIMMED</criterion_checked>
  </item>
</section22>
<section23>
  <title>SECURING THE A/C</title>
  <item>
    <check>PARKING BRAKE</check>
    <criterion_unchecked>CHECK ON</criterion_unchecked>
    <criterion_checked>ON</criterion_checked>
  </item>
  <item>
    <check>CREW OXY SUPPLY</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>ADIRS 1,2,3</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>EXT LT</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>APU BLEED</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>APU MASTER</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>EMER EXIT LT</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>NO SMOKING</check>
    <criterion>OFF</criterion>
  </item>
  <item>
    <check>EXT PWR</check>
    <criterion>AS RQRD</criterion>
  </item>
  <item>
    <check>BAT 1+2</check>
    <criterion>OFF</criterion>
  </item>
</section23>`;

if (typeof module !== 'undefined' && module.exports) { module.exports = { XML_DATA }; }