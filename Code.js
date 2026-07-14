{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red77\green80\blue85;\red246\green247\blue249;\red46\green49\blue51;
\red20\green67\blue174;\red186\green6\blue115;\red162\green0\blue16;\red21\green98\blue39;\red0\green0\blue0;
\red18\green115\blue126;\red97\green3\blue173;}
{\*\expandedcolortbl;;\cssrgb\c37255\c38824\c40784;\cssrgb\c97255\c97647\c98039;\cssrgb\c23529\c25098\c26275;
\cssrgb\c9412\c35294\c73725;\cssrgb\c78824\c15294\c52549;\cssrgb\c70196\c7843\c7059;\cssrgb\c7451\c45098\c20000;\cssrgb\c0\c0\c0;
\cssrgb\c3529\c52157\c56863;\cssrgb\c46275\c15294\c73333;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs26 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 /// --- CONFIGURATION SECTION ---\cf4 \cb1 \strokec4 \
\
\cf2 \cb3 \strokec2 // 1. Enter the IDs for your Google Docs templates.\cf4 \cb1 \strokec4 \
\cf2 \cb3 \strokec2 // (You can find this in the URL of your Google Doc: https://docs.google.com/document/d/YOUR_TEMPLATE_ID/edit)\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 ADVANCE_YES_TEMPLATE_ID\cf4 \strokec4  = \cf7 \strokec7 "YOUR_ADVANCE_YES_TEMPLATE_ID_HERE"\cf4 \strokec4 ; \cb1 \
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 ADVANCE_NO_TEMPLATE_ID\cf4 \strokec4  = \cf7 \strokec7 "YOUR_ADVANCE_NO_TEMPLATE_ID_HERE"\cf4 \strokec4 ;   \cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // 2. Enter the ID for the Google Drive folder where the final PDFs should be stored.\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 OUTPUT_FOLDER_ID\cf4 \strokec4  = \cf7 \strokec7 "YOUR_OUTPUT_FOLDER_ID_HERE"\cf4 \strokec4 ; \cb1 \
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 ADMIN_EMAIL_ADDRESS\cf4 \strokec4  = \cf7 \strokec7 "your.hr.email@company.com"\cf4 \strokec4 ;       \cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // 3. Define the EXACT HEADER NAMES for the required columns in your Form Responses sheet.\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 HEADER_TIMESTAMP\cf4 \strokec4  = \cf7 \strokec7 "Timestamp"\cf4 \strokec4 ; \cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // Map the Google Sheet Headers (left) to the \{\{Keys\}\} used in your Google Doc Template (right)\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 HEADER_MAPPING\cf4 \strokec4  = \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf2 \strokec2 // Personal and Calculated Fields\cf4 \cb1 \strokec4 \
\cb3   \cf7 \strokec7 "Employee's position"\cf4 \strokec4 : \cf7 \strokec7 "Employee_Position"\cf4 \strokec4 , \cf2 \strokec2 // Fixed typo here\cf4 \cb1 \strokec4 \
\cb3   \cf7 \strokec7 "Employee's name and surname"\cf4 \strokec4 : \cf7 \strokec7 "Employee_NameSurn"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Manager's position"\cf4 \strokec4 : \cf7 \strokec7 "Manager_Position"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Manager's name and surname"\cf4 \strokec4 : \cf7 \strokec7 "Manager_NameSurn"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Did you receive an advance?"\cf4 \strokec4 : \cf7 \strokec7 "AdvanceYesNo"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Total expenses"\cf4 \strokec4 : \cf7 \strokec7 "Total_Expenses"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Closing balance"\cf4 \strokec4 : \cf7 \strokec7 "Closing_Balance"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Advance amount"\cf4 \strokec4 : \cf7 \strokec7 "Advance_Amount"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Advance date"\cf4 \strokec4 : \cf7 \strokec7 "Advance_Date"\cf4 \strokec4 ,\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 // Receipt Mapping (Matches up to 3 receipts)\cf4 \cb1 \strokec4 \
\cb3   \cf7 \strokec7 "Receipt No.1 date"\cf4 \strokec4 : \cf7 \strokec7 "Receipt1_Date"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.1 company"\cf4 \strokec4 : \cf7 \strokec7 "Receipt1_Company"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.1 number"\cf4 \strokec4 : \cf7 \strokec7 "Receipt1_Num"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Receipt No.1 amount"\cf4 \strokec4 : \cf7 \strokec7 "Receipt1_Amount"\cf4 \strokec4 ,\cb1 \
\cb3   \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.2 date"\cf4 \strokec4 : \cf7 \strokec7 "Receipt2_Date"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.2 company"\cf4 \strokec4 : \cf7 \strokec7 "Receipt2_Company"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.2 number"\cf4 \strokec4 : \cf7 \strokec7 "Receipt2_Num"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Receipt No.2 amount"\cf4 \strokec4 : \cf7 \strokec7 "Receipt2_Amount"\cf4 \strokec4 ,\cb1 \
\
\cb3   \cf7 \strokec7 "Receipt No.3 date"\cf4 \strokec4 : \cf7 \strokec7 "Receipt3_Date"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.3 company"\cf4 \strokec4 : \cf7 \strokec7 "Receipt3_Company"\cf4 \strokec4 , \cb1 \
\cb3   \cf7 \strokec7 "Receipt No.3 number"\cf4 \strokec4 : \cf7 \strokec7 "Receipt3_Num"\cf4 \strokec4 ,\cb1 \
\cb3   \cf7 \strokec7 "Receipt No.3 amount"\cf4 \strokec4 : \cf7 \strokec7 "Receipt3_Amount"\cf4 \cb1 \strokec4 \
\cb3 \};\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \cf6 \strokec6 SHEETS_RESPONSE_NAME\cf4 \strokec4  = \cf7 \strokec7 "Form responses 1"\cf4 \strokec4 ; \cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 // --- END OF CONFIGURATION SECTION ---\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf8 \cb3 \strokec8 /**\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Helper function to find a column's index by its header name.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Uses aggressive trimming to ensure an exact match.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  */\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 function\cf4 \strokec4  \strokec9 getColumnIndexByName\strokec4 (\strokec9 sheet\strokec4 , \strokec9 headerName\strokec4 ) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 headers\strokec4  = \strokec9 sheet\strokec4 .\strokec9 getRange\strokec4 (\cf10 \strokec10 1\cf4 \strokec4 , \cf10 \strokec10 1\cf4 \strokec4 , \cf10 \strokec10 1\cf4 \strokec4 , \strokec9 sheet\strokec4 .\strokec9 getLastColumn\strokec4 ()).\strokec9 getValues\strokec4 ()[\cf10 \strokec10 0\cf4 \strokec4 ];\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 cleanString\strokec4  = (\strokec9 str\strokec4 ) => \cf6 \strokec6 String\cf4 \strokec4 (\strokec9 str\strokec4 ).\strokec9 replace\strokec4 (\cf11 \strokec11 /\\s+/\cf5 \strokec5 g\cf4 \strokec4 , \cf7 \strokec7 ' '\cf4 \strokec4 ).\strokec9 trim\strokec4 ();\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 normalizedTargetHeader\strokec4  = \strokec9 cleanString\strokec4 (\strokec9 headerName\strokec4 );\cb1 \
\
\cb3   \cf5 \strokec5 let\cf4 \strokec4  \strokec9 index\strokec4  = -\cf10 \strokec10 1\cf4 \strokec4 ;\cb1 \
\cb3   \cf5 \strokec5 for\cf4 \strokec4  (\cf5 \strokec5 let\cf4 \strokec4  \strokec9 i\strokec4  = \cf10 \strokec10 0\cf4 \strokec4 ; \strokec9 i\strokec4  < \strokec9 headers\strokec4 .\strokec9 length\strokec4 ; \strokec9 i\strokec4 ++) \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 currentHeader\strokec4  = \strokec9 cleanString\strokec4 (\strokec9 headers\strokec4 [\strokec9 i\strokec4 ]);\cb1 \
\cb3     \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 currentHeader\strokec4  === \strokec9 normalizedTargetHeader\strokec4 ) \{\cb1 \
\cb3       \strokec9 index\strokec4  = \strokec9 i\strokec4 ;\cb1 \
\cb3       \cf5 \strokec5 break\cf4 \strokec4 ;\cb1 \
\cb3     \}\cb1 \
\cb3   \}\cb1 \
\cb3   \cf5 \strokec5 return\cf4 \strokec4  \strokec9 index\strokec4  !== -\cf10 \strokec10 1\cf4 \strokec4  ? \strokec9 index\strokec4  + \cf10 \strokec10 1\cf4 \strokec4  : -\cf10 \strokec10 1\cf4 \strokec4 ;\cb1 \
\cb3 \}\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \cb3 \strokec8 /**\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Sends an email notification to the administrator with the submission summary.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  */\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 function\cf4 \strokec4  \strokec9 notifyAdminOfSubmission\strokec4 (\strokec9 employeeName\strokec4 , \strokec9 docUrl\strokec4 ) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 subject\strokec4  = \cf7 \strokec7 `[ADVANCE REPORT] New Submission from \cf4 \strokec4 $\{\strokec9 employeeName\strokec4 \}\cf7 \strokec7 `\cf4 \strokec4 ;\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 body\strokec4  = \cf7 \strokec7 `A new Advance Report has been submitted and processed for \cf4 \strokec4 $\{\strokec9 employeeName\strokec4 \}\cf7 \strokec7 .\\n\\n`\cf4 \strokec4  +\cb1 \
\cb3                \cf7 \strokec7 `You can find the generated PDF document here:\\n\cf4 \strokec4 $\{\strokec9 docUrl\strokec4 \}\cf7 \strokec7 \\n\\n`\cf4 \strokec4  +\cb1 \
\cb3                \cf7 \strokec7 `The PDF is also saved in the designated Google Drive folder.\\n\\n`\cf4 \strokec4  +\cb1 \
\cb3                \cf7 \strokec7 `Thank you.`\cf4 \strokec4 ;\cb1 \
\cb3   \cb1 \
\cb3   \cf5 \strokec5 try\cf4 \strokec4  \{\cb1 \
\cb3     \cf6 \strokec6 MailApp\cf4 \strokec4 .\strokec9 sendEmail\strokec4 (\cf6 \strokec6 ADMIN_EMAIL_ADDRESS\cf4 \strokec4 , \strokec9 subject\strokec4 , \strokec9 body\strokec4 );\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "Notification email sent successfully to "\cf4 \strokec4  + \cf6 \strokec6 ADMIN_EMAIL_ADDRESS\cf4 \strokec4 );\cb1 \
\cb3   \} \cf5 \strokec5 catch\cf4 \strokec4  (\strokec9 error\strokec4 ) \{\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "Error sending notification email: "\cf4 \strokec4  + \strokec9 error\strokec4 .\strokec9 toString\strokec4 ());\cb1 \
\cb3   \}\cb1 \
\cb3 \}\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \cb3 \strokec8 /**\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Replaces placeholders in the tables, row by row, using aggressive cell replacement.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Bypasses hidden text runs or formatting issues for missing/blank values.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  */\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 function\cf4 \strokec4  \strokec9 replacePlaceholdersInTables\strokec4 (\strokec9 doc\strokec4 , \strokec9 data\strokec4 ) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 body\strokec4  = \strokec9 doc\strokec4 .\strokec9 getBody\strokec4 ();\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 numChildren\strokec4  = \strokec9 body\strokec4 .\strokec9 getNumChildren\strokec4 ();\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 // 1. Iterate through all tables\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 for\cf4 \strokec4  (\cf5 \strokec5 let\cf4 \strokec4  \strokec9 i\strokec4  = \cf10 \strokec10 0\cf4 \strokec4 ; \strokec9 i\strokec4  < \strokec9 numChildren\strokec4 ; \strokec9 i\strokec4 ++) \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 child\strokec4  = \strokec9 body\strokec4 .\strokec9 getChild\strokec4 (\strokec9 i\strokec4 );\cb1 \
\cb3     \cb1 \
\cb3     \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 child\strokec4 .\strokec9 getType\strokec4 () === \cf6 \strokec6 DocumentApp\cf4 \strokec4 .\cf6 \strokec6 ElementType\cf4 \strokec4 .\cf6 \strokec6 TABLE\cf4 \strokec4 ) \{\cb1 \
\cb3       \cf5 \strokec5 const\cf4 \strokec4  \strokec9 table\strokec4  = \strokec9 child\strokec4 .\strokec9 asTable\strokec4 ();\cb1 \
\cb3       \cf5 \strokec5 for\cf4 \strokec4  (\cf5 \strokec5 let\cf4 \strokec4  \strokec9 r\strokec4  = \cf10 \strokec10 0\cf4 \strokec4 ; \strokec9 r\strokec4  < \strokec9 table\strokec4 .\strokec9 getNumRows\strokec4 (); \strokec9 r\strokec4 ++) \{\cb1 \
\cb3         \cf5 \strokec5 const\cf4 \strokec4  \strokec9 row\strokec4  = \strokec9 table\strokec4 .\strokec9 getRow\strokec4 (\strokec9 r\strokec4 );\cb1 \
\cb3         \cb1 \
\cb3         \cf5 \strokec5 for\cf4 \strokec4  (\cf5 \strokec5 let\cf4 \strokec4  \strokec9 c\strokec4  = \cf10 \strokec10 0\cf4 \strokec4 ; \strokec9 c\strokec4  < \strokec9 row\strokec4 .\strokec9 getNumCells\strokec4 (); \strokec9 c\strokec4 ++) \{\cb1 \
\cb3           \cf5 \strokec5 const\cf4 \strokec4  \strokec9 cell\strokec4  = \strokec9 row\strokec4 .\strokec9 getCell\strokec4 (\strokec9 c\strokec4 );\cb1 \
\cb3           \cf5 \strokec5 const\cf4 \strokec4  \strokec9 cellText\strokec4  = \strokec9 cell\strokec4 .\strokec9 getText\strokec4 (); \cb1 \
\cb3           \cf5 \strokec5 const\cf4 \strokec4  \strokec9 placeholderRegex\strokec4  = \cf11 \strokec11 /\\\{\\\{([^\}]+)\\\}\\\}/\cf5 \strokec5 g\cf4 \strokec4 ;\cb1 \
\cb3           \cf5 \strokec5 let\cf4 \strokec4  \strokec9 match\strokec4 ;\cb1 \
\cb3           \cb1 \
\cb3           \cf5 \strokec5 while\cf4 \strokec4  ((\strokec9 match\strokec4  = \strokec9 placeholderRegex\strokec4 .\strokec9 exec\strokec4 (\strokec9 cellText\strokec4 )) !== \cf5 \strokec5 null\cf4 \strokec4 ) \{\cb1 \
\cb3             \cf5 \strokec5 const\cf4 \strokec4  \strokec9 key\strokec4  = \strokec9 match\strokec4 [\cf10 \strokec10 1\cf4 \strokec4 ].\strokec9 trim\strokec4 (); \cb1 \
\cb3             \cf5 \strokec5 const\cf4 \strokec4  \strokec9 fullPlaceholder\strokec4  = \strokec9 match\strokec4 [\cf10 \strokec10 0\cf4 \strokec4 ]; \cb1 \
\cb3             \cb1 \
\cb3             \cf5 \strokec5 let\cf4 \strokec4  \strokec9 replacementValue\strokec4  = \cf7 \strokec7 " "\cf4 \strokec4 ; \cb1 \
\cb3             \cb1 \
\cb3             \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 data\strokec4 .\strokec9 hasOwnProperty\strokec4 (\strokec9 key\strokec4 )) \{\cb1 \
\cb3               \strokec9 replacementValue\strokec4  = \strokec9 data\strokec4 [\strokec9 key\strokec4 ] ? \strokec9 data\strokec4 [\strokec9 key\strokec4 ].\strokec9 toString\strokec4 () : \cf7 \strokec7 " "\cf4 \strokec4 ;\cb1 \
\cb3               \strokec9 cell\strokec4 .\strokec9 clear\strokec4 ();\cb1 \
\cb3               \strokec9 cell\strokec4 .\strokec9 setText\strokec4 (\strokec9 replacementValue\strokec4 ); \cb1 \
\cb3               \cf5 \strokec5 break\cf4 \strokec4 ; \cb1 \
\cb3             \} \cf5 \strokec5 else\cf4 \strokec4  \{\cb1 \
\cb3                \strokec9 cell\strokec4 .\strokec9 replaceText\strokec4 (\strokec9 fullPlaceholder\strokec4 , \cf7 \strokec7 " "\cf4 \strokec4 );\cb1 \
\cb3             \}\cb1 \
\cb3           \}\cb1 \
\cb3         \}\cb1 \
\cb3       \}\cb1 \
\cb3     \}\cb1 \
\cb3   \}\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 // 2. Standard replacement for placeholders outside of tables\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 for\cf4 \strokec4  (\cf5 \strokec5 const\cf4 \strokec4  \strokec9 key\strokec4  \cf5 \strokec5 in\cf4 \strokec4  \strokec9 data\strokec4 ) \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 searchPattern\strokec4  = \cf7 \strokec7 `\\\\\{\\\\\{\cf4 \strokec4 $\{\strokec9 key\strokec4 \}\cf7 \strokec7 \\\\\}\\\\\}`\cf4 \strokec4 ;\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 value\strokec4  = \strokec9 data\strokec4 [\strokec9 key\strokec4 ] ? \strokec9 data\strokec4 [\strokec9 key\strokec4 ].\strokec9 toString\strokec4 () : \cf7 \strokec7 " "\cf4 \strokec4 ;\cb1 \
\cb3     \strokec9 body\strokec4 .\strokec9 replaceText\strokec4 (\strokec9 searchPattern\strokec4 , \strokec9 value\strokec4 );\cb1 \
\cb3   \}\cb1 \
\cb3 \}\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \cb3 \strokec8 /**\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Main function that triggers automatically when the Google Form is submitted.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  */\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 function\cf4 \strokec4  \strokec9 onFormSubmit\strokec4 (\strokec9 e\strokec4 ) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 ss\strokec4  = \cf6 \strokec6 SpreadsheetApp\cf4 \strokec4 .\strokec9 getActiveSpreadsheet\strokec4 ();\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 sheet\strokec4  = \strokec9 ss\strokec4 .\strokec9 getSheetByName\strokec4 (\cf6 \strokec6 SHEETS_RESPONSE_NAME\cf4 \strokec4 );\cb1 \
\cb3   \cb1 \
\cb3   \cf5 \strokec5 if\cf4 \strokec4  (!\strokec9 sheet\strokec4 ) \{\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "Error: Response sheet not found."\cf4 \strokec4 );\cb1 \
\cb3     \cf5 \strokec5 return\cf4 \strokec4 ;\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 // Bulletproof row detection: grab the last row of the sheet directly\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 submissionRow\strokec4  = \strokec9 sheet\strokec4 .\strokec9 getLastRow\strokec4 ();\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 numColumns\strokec4  = \strokec9 sheet\strokec4 .\strokec9 getLastColumn\strokec4 ();\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 fullRowData\strokec4  = \strokec9 sheet\strokec4 .\strokec9 getRange\strokec4 (\strokec9 submissionRow\strokec4 , \cf10 \strokec10 1\cf4 \strokec4 , \cf10 \strokec10 1\cf4 \strokec4 , \strokec9 numColumns\strokec4 ).\strokec9 getValues\strokec4 ()[\cf10 \strokec10 0\cf4 \strokec4 ]; \cb1 \
\
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 reportData\strokec4  = \{\};\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 // --- Data Retrieval and Mapping ---\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 for\cf4 \strokec4  (\cf5 \strokec5 const\cf4 \strokec4  \strokec9 longHeader\strokec4  \cf5 \strokec5 in\cf4 \strokec4  \cf6 \strokec6 HEADER_MAPPING\cf4 \strokec4 ) \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 shortKey\strokec4  = \cf6 \strokec6 HEADER_MAPPING\cf4 \strokec4 [\strokec9 longHeader\strokec4 ];\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 columnIndex\strokec4  = \strokec9 getColumnIndexByName\strokec4 (\strokec9 sheet\strokec4 , \strokec9 longHeader\strokec4 ); \cb1 \
\cb3     \cb1 \
\cb3     \cf5 \strokec5 let\cf4 \strokec4  \strokec9 value\strokec4  = \cf7 \strokec7 " "\cf4 \strokec4 ; \cb1 \
\cb3     \cb1 \
\cb3     \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 columnIndex\strokec4  !== -\cf10 \strokec10 1\cf4 \strokec4 ) \{\cb1 \
\cb3       \cf5 \strokec5 const\cf4 \strokec4  \strokec9 rawValue\strokec4  = \strokec9 fullRowData\strokec4 [\strokec9 columnIndex\strokec4  - \cf10 \strokec10 1\cf4 \strokec4 ]; \cb1 \
\cb3       \cb1 \
\cb3       \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 rawValue\strokec4  !== \cf5 \strokec5 null\cf4 \strokec4  && \strokec9 rawValue\strokec4  !== \cf5 \strokec5 undefined\cf4 \strokec4  && \strokec9 rawValue\strokec4  !== \cf7 \strokec7 ""\cf4 \strokec4 ) \{\cb1 \
\cb3         \cf2 \strokec2 // Date formatting based on your new keys\cf4 \cb1 \strokec4 \
\cb3         \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 shortKey\strokec4 .\strokec9 includes\strokec4 (\cf7 \strokec7 'Date'\cf4 \strokec4 ) && \strokec9 rawValue\strokec4  \cf5 \strokec5 instanceof\cf4 \strokec4  \cf6 \strokec6 Date\cf4 \strokec4 ) \{\cb1 \
\cb3           \strokec9 value\strokec4  = \cf6 \strokec6 Utilities\cf4 \strokec4 .\strokec9 formatDate\strokec4 (\strokec9 rawValue\strokec4 , \strokec9 ss\strokec4 .\strokec9 getSpreadsheetTimeZone\strokec4 (), \cf7 \strokec7 "dd.MM.yyyy"\cf4 \strokec4 );\cb1 \
\cb3         \} \cb1 \
\cb3         \cf2 \strokec2 // Number formatting based on your new keys\cf4 \cb1 \strokec4 \
\cb3         \cf5 \strokec5 else\cf4 \strokec4  \cf5 \strokec5 if\cf4 \strokec4  (\cf5 \strokec5 typeof\cf4 \strokec4  \strokec9 rawValue\strokec4  === \cf7 \strokec7 'number'\cf4 \strokec4  && (\strokec9 shortKey\strokec4 .\strokec9 includes\strokec4 (\cf7 \strokec7 'Amount'\cf4 \strokec4 ) || \strokec9 shortKey\strokec4 .\strokec9 includes\strokec4 (\cf7 \strokec7 'Balance'\cf4 \strokec4 ) || \strokec9 shortKey\strokec4 .\strokec9 includes\strokec4 (\cf7 \strokec7 'Expenses'\cf4 \strokec4 ))) \{\cb1 \
\cb3           \strokec9 value\strokec4  = \strokec9 rawValue\strokec4 .\strokec9 toFixed\strokec4 (\cf10 \strokec10 2\cf4 \strokec4 );\cb1 \
\cb3         \} \cb1 \
\cb3         \cf2 \strokec2 // Fallback to text\cf4 \cb1 \strokec4 \
\cb3         \cf5 \strokec5 else\cf4 \strokec4  \{\cb1 \
\cb3           \strokec9 value\strokec4  = \strokec9 rawValue\strokec4 .\strokec9 toString\strokec4 ();\cb1 \
\cb3         \}\cb1 \
\cb3       \}\cb1 \
\cb3     \} \cf5 \strokec5 else\cf4 \strokec4  \{\cb1 \
\cb3        \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 shortKey\strokec4  === \cf7 \strokec7 'Employee_NameSurn'\cf4 \strokec4 ) \{\cb1 \
\cb3          \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "Error: Critical column header not found for: "\cf4 \strokec4  + \strokec9 longHeader\strokec4 );\cb1 \
\cb3          \cf5 \strokec5 return\cf4 \strokec4 ;\cb1 \
\cb3       \}\cb1 \
\cb3     \}\cb1 \
\cb3     \strokec9 reportData\strokec4 [\strokec9 shortKey\strokec4 ] = \strokec9 value\strokec4 ;\cb1 \
\cb3   \}\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 // --- Timestamp Retrieval ---\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 timestampIndex\strokec4  = \strokec9 getColumnIndexByName\strokec4 (\strokec9 sheet\strokec4 , \cf6 \strokec6 HEADER_TIMESTAMP\cf4 \strokec4 );\cb1 \
\cb3   \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 timestampIndex\strokec4  !== -\cf10 \strokec10 1\cf4 \strokec4 ) \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 timestampRawValue\strokec4  = \strokec9 fullRowData\strokec4 [\strokec9 timestampIndex\strokec4  - \cf10 \strokec10 1\cf4 \strokec4 ];\cb1 \
\cb3     \cf5 \strokec5 let\cf4 \strokec4  \strokec9 submissionDate\strokec4  = \cf7 \strokec7 "N/A"\cf4 \strokec4 ;\cb1 \
\cb3     \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 timestampRawValue\strokec4  \cf5 \strokec5 instanceof\cf4 \strokec4  \cf6 \strokec6 Date\cf4 \strokec4 ) \{\cb1 \
\cb3       \strokec9 submissionDate\strokec4  = \cf6 \strokec6 Utilities\cf4 \strokec4 .\strokec9 formatDate\strokec4 (\strokec9 timestampRawValue\strokec4 , \strokec9 ss\strokec4 .\strokec9 getSpreadsheetTimeZone\strokec4 (), \cf7 \strokec7 "dd.MM.yyyy"\cf4 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3     \strokec9 reportData\strokec4 [\cf7 \strokec7 "Report_Date"\cf4 \strokec4 ] = \strokec9 submissionDate\strokec4 ; \cf2 \strokec2 // Maps to the \{\{Report_Date\}\} at the top of your doc\cf4 \cb1 \strokec4 \
\cb3   \}\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 // --- Template Selection Logic ---\cf4 \cb1 \strokec4 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 advanceReceivedValue\strokec4  = \strokec9 reportData\strokec4 [\cf7 \strokec7 "AdvanceYesNo"\cf4 \strokec4 ];\cb1 \
\cb3   \cf5 \strokec5 const\cf4 \strokec4  \strokec9 advanceValue\strokec4  = \strokec9 advanceReceivedValue\strokec4  ? \strokec9 advanceReceivedValue\strokec4 .\strokec9 toString\strokec4 ().\strokec9 trim\strokec4 ().\strokec9 toLowerCase\strokec4 () : \cf7 \strokec7 ""\cf4 \strokec4 ;\cb1 \
\cb3   \cf5 \strokec5 let\cf4 \strokec4  \strokec9 templateId\strokec4 ;\cb1 \
\cb3   \cb1 \
\cb3   \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 advanceValue\strokec4 .\strokec9 includes\strokec4 (\cf7 \strokec7 "yes"\cf4 \strokec4 )) \{ \cb1 \
\cb3     \strokec9 templateId\strokec4  = \cf6 \strokec6 ADVANCE_YES_TEMPLATE_ID\cf4 \strokec4 ;\cb1 \
\cb3   \} \cf5 \strokec5 else\cf4 \strokec4  \cf5 \strokec5 if\cf4 \strokec4  (\strokec9 advanceValue\strokec4 .\strokec9 includes\strokec4 (\cf7 \strokec7 "no"\cf4 \strokec4 )) \{\cb1 \
\cb3     \strokec9 templateId\strokec4  = \cf6 \strokec6 ADVANCE_NO_TEMPLATE_ID\cf4 \strokec4 ;\cb1 \
\cb3   \} \cf5 \strokec5 else\cf4 \strokec4  \{\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 `Advance status not recognized. Value received: \cf4 \strokec4 $\{\strokec9 advanceReceivedValue\strokec4 \}\cf7 \strokec7 `\cf4 \strokec4 );\cb1 \
\cb3     \cf5 \strokec5 return\cf4 \strokec4 ;\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 // Pass the correct shortKey for the file name \cf4 \cb1 \strokec4 \
\cb3   \strokec9 createAdvanceReportPDF\strokec4 (\strokec9 templateId\strokec4 , \strokec9 reportData\strokec4 , \strokec9 reportData\strokec4 .\cf6 \strokec6 Employee_NameSurn\cf4 \strokec4 );\cb1 \
\cb3 \}\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf8 \cb3 \strokec8 /**\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  * Creates a PDF document from a Google Docs template, replaces placeholders, and saves it.\cf4 \cb1 \strokec4 \
\cf8 \cb3 \strokec8  */\cf4 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 function\cf4 \strokec4  \strokec9 createAdvanceReportPDF\strokec4 (\strokec9 templateId\strokec4 , \strokec9 data\strokec4 , \strokec9 employeeName\strokec4 ) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf5 \strokec5 let\cf4 \strokec4  \strokec9 docUrl\strokec4  = \cf7 \strokec7 "N/A"\cf4 \strokec4 ;\cb1 \
\cb3   \cf5 \strokec5 try\cf4 \strokec4  \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 driveFolder\strokec4  = \cf6 \strokec6 DriveApp\cf4 \strokec4 .\strokec9 getFolderById\strokec4 (\cf6 \strokec6 OUTPUT_FOLDER_ID\cf4 \strokec4 );\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 templateFile\strokec4  = \cf6 \strokec6 DriveApp\cf4 \strokec4 .\strokec9 getFileById\strokec4 (\strokec9 templateId\strokec4 );\cb1 \
\
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 ss\strokec4  = \cf6 \strokec6 SpreadsheetApp\cf4 \strokec4 .\strokec9 getActiveSpreadsheet\strokec4 ();\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 dateStamp\strokec4  = \cf6 \strokec6 Utilities\cf4 \strokec4 .\strokec9 formatDate\strokec4 (\cf5 \strokec5 new\cf4 \strokec4  \cf6 \strokec6 Date\cf4 \strokec4 (), \strokec9 ss\strokec4 .\strokec9 getSpreadsheetTimeZone\strokec4 (), \cf7 \strokec7 "dd-MM-yyyy"\cf4 \strokec4 ); \cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 newDocName\strokec4  = \cf7 \strokec7 `Advance Report - \cf4 \strokec4 $\{\strokec9 employeeName\strokec4 \}\cf7 \strokec7  - \cf4 \strokec4 $\{\strokec9 dateStamp\strokec4 \}\cf7 \strokec7 `\cf4 \strokec4 ;\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 tempFile\strokec4  = \strokec9 templateFile\strokec4 .\strokec9 makeCopy\strokec4 (\strokec9 newDocName\strokec4 );\cb1 \
\cb3     \cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 doc\strokec4  = \cf6 \strokec6 DocumentApp\cf4 \strokec4 .\strokec9 openById\strokec4 (\strokec9 tempFile\strokec4 .\strokec9 getId\strokec4 ());\cb1 \
\cb3     \strokec9 replacePlaceholdersInTables\strokec4 (\strokec9 doc\strokec4 , \strokec9 data\strokec4 );\cb1 \
\cb3     \strokec9 doc\strokec4 .\strokec9 saveAndClose\strokec4 ();\cb1 \
\
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 pdfBlob\strokec4  = \strokec9 tempFile\strokec4 .\strokec9 getAs\strokec4 (\cf6 \strokec6 MimeType\cf4 \strokec4 .\cf6 \strokec6 PDF\cf4 \strokec4 );\cb1 \
\cb3     \strokec9 pdfBlob\strokec4 .\strokec9 setName\strokec4 (\strokec9 newDocName\strokec4  + \cf7 \strokec7 ".pdf"\cf4 \strokec4 );\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 newFile\strokec4  = \strokec9 driveFolder\strokec4 .\strokec9 createFile\strokec4 (\strokec9 pdfBlob\strokec4 );\cb1 \
\cb3     \strokec9 docUrl\strokec4  = \strokec9 newFile\strokec4 .\strokec9 getUrl\strokec4 (); \cb1 \
\
\cb3     \strokec9 tempFile\strokec4 .\strokec9 setTrashed\strokec4 (\cf5 \strokec5 true\cf4 \strokec4 );\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "Successfully generated PDF: "\cf4 \strokec4  + \strokec9 newDocName\strokec4 );\cb1 \
\cb3     \cb1 \
\cb3     \strokec9 notifyAdminOfSubmission\strokec4 (\strokec9 employeeName\strokec4 , \strokec9 docUrl\strokec4 );\cb1 \
\
\cb3   \} \cf5 \strokec5 catch\cf4 \strokec4  (\strokec9 error\strokec4 ) \{\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "Error generating document: "\cf4 \strokec4  + \strokec9 error\strokec4 .\strokec9 toString\strokec4 ());\cb1 \
\cb3   \}\cb1 \
\cb3 \}\cb1 \
\pard\pardeftab720\partightenfactor0
\cf5 \cb3 \strokec5 function\cf4 \strokec4  \strokec9 testDriveConnection\strokec4 () \{\cb1 \
\cf5 \cb3 \strokec5 const\cf4 \strokec4  \strokec9 testId\strokec4  = \cf6 \strokec6 ADVANCE_NO_TEMPLATE_ID\cf4 \strokec4 ;\cb1 \
\pard\pardeftab720\partightenfactor0
\cf4 \cb3   \cf5 \strokec5 try\cf4 \strokec4  \{\cb1 \
\cb3     \cf5 \strokec5 const\cf4 \strokec4  \strokec9 file\strokec4  = \cf6 \strokec6 DriveApp\cf4 \strokec4 .\strokec9 getFileById\strokec4 (\strokec9 testId\strokec4 );\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "SUCCESS! Found the file: "\cf4 \strokec4  + \strokec9 file\strokec4 .\strokec9 getName\strokec4 ());\cb1 \
\cb3   \} \cf5 \strokec5 catch\cf4 \strokec4  (\strokec9 error\strokec4 ) \{\cb1 \
\cb3     \cf6 \strokec6 Logger\cf4 \strokec4 .\strokec9 log\strokec4 (\cf7 \strokec7 "FAIL! Could not get the file. Error: "\cf4 \strokec4  + \strokec9 error\strokec4 .\strokec9 toString\strokec4 ());\cb1 \
\cb3   \}\cb1 \
\cb3 \}\cb1 \
}
