import { stubString } from "lodash-es";
import moment from "moment"


let _1510030 = {
    print: async (that, reportInfo, p_search)  => {
        //let selectedEmps = p_search ? p_search.join(',') : '';
        let p_param = p_search;
        
        // let FROM_DT = [p_search[3]];
        //let FROM_DT= (moment(String(that.selectedFromDate), "YYYYMMDD")).format("DD/MM/YYYY");
        
        let excel = [];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        // reportHeader = {
        //   FROM_DT:FROM_DT,
        //   TO_DT:TO_DT
        //     //USER_NAME: that.user.USER_NAME,
        //   };
       

        switch (report_no) {
            case "01": {     
                excel = null;
                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }

                await exceljs.createWorkbook(that, report_path);
                let worksheet = exceljs.worksheet();  

                const dsoMaster = {
                            type: 'grid',
                            selpro: 'HR_RPT_1510030_CUR_VITAE',
                            para: p_param
                        };

                let dataMaster = await that._dsoCall(dsoMaster, 'select', false);

                if( dataMaster.length > 0)
                {
                  let _startRow = 1; let _startCol = 1; // col A
                  let _endRow = 40; let _endCol = 9 //col R
                  let _rowCount = _endRow - _startRow + 1
                  let tmpIdx = 0;
                  let currMaster="";

                  //copy trc
                
                  for (let i = 0; i < dataMaster.length; i++) 
                  {
                    
                        if (i>0){
                            for (let j = 0; j < _rowCount; j++) {
                                let _sourceRow = _startRow + j + ((tmpIdx-1) * _rowCount);
                                let _targetRow = _startRow + j + (tmpIdx * _rowCount);

                                exceljs.copyRow(_targetRow, _sourceRow, 'c');   
                            }
                            worksheet.getRow(tmpIdx * _rowCount).addPageBreak();
                            
                        }
                      
                    currMaster = dataMaster[i];
                    let tmpData = {...currMaster};

                      
                      let _Row1 = 1 + (tmpIdx*_rowCount);
                      let _Row2 = 2 + (tmpIdx*_rowCount);
                      let _Row4 = 4 + (tmpIdx*_rowCount);
                      let _Row6 = 6 + (tmpIdx*_rowCount);
                      let _Row5 = 5 + (tmpIdx*_rowCount);
                      let _Row7 = 7 + (tmpIdx*_rowCount);
                      let _Row8 = 8 + (tmpIdx*_rowCount);
                      let _Row9 = 9 + (tmpIdx*_rowCount);
                      let _Row10 = 10 + (tmpIdx*_rowCount);
                      let _Row11 = 11 + (tmpIdx*_rowCount);
                      let _Row12 = 12 + (tmpIdx*_rowCount);
                      let _Row13 = 13 + (tmpIdx*_rowCount);
                      let _Row14 = 14 + (tmpIdx*_rowCount);
                      let _Row16 = 16 + (tmpIdx*_rowCount);
                      let _Row17 = 17 + (tmpIdx*_rowCount);
                      let _Row18 = 18 + (tmpIdx*_rowCount);
                      let _Row19 = 19 + (tmpIdx*_rowCount);
                      let _Row20 = 20 + (tmpIdx*_rowCount);
                      let _Row21 = 21 + (tmpIdx*_rowCount);
                      let _Row22 = 22 + (tmpIdx*_rowCount);  
                      let _Row23 = 23 + (tmpIdx*_rowCount);
                      let _Row25 = 25 + (tmpIdx*_rowCount);
                      let _Row26 = 26 + (tmpIdx*_rowCount);
                      let _Row27 = 27 + (tmpIdx*_rowCount);
                      let _Row28 = 28 + (tmpIdx*_rowCount);
                      let _Row29 = 29 + (tmpIdx*_rowCount);
                      let _Row30 = 30 + (tmpIdx*_rowCount);
                      let _Row31 = 31 + (tmpIdx*_rowCount);
                      let _Row33 = 33 + (tmpIdx*_rowCount);
                      let _Row34 = 34 + (tmpIdx*_rowCount);
                      let _Row35 = 35 + (tmpIdx*_rowCount);
                      let _Row36 = 36 + (tmpIdx*_rowCount);
                      let _Row37 = 37 + (tmpIdx*_rowCount);
                      let _Row38 = 38 + (tmpIdx*_rowCount);

                      worksheet.unMergeCells(`A${_Row1}: A${_Row4}`);
                      worksheet.mergeCells(`A${_Row1}: A${_Row4}`); 

                      worksheet.unMergeCells(`C${_Row2}: I${_Row2}`);
                      worksheet.mergeCells(`C${_Row2}: I${_Row2}`);  

                      worksheet.unMergeCells(`A${_Row5}: I${_Row5}`);
                      worksheet.mergeCells(`A${_Row5}: I${_Row5}`);  
                      
                      worksheet.unMergeCells(`C${_Row6}: I${_Row6}`);
                      worksheet.mergeCells(`C${_Row6}: I${_Row6}`);  

                      worksheet.unMergeCells(`C${_Row7}: I${_Row7}`);
                      worksheet.mergeCells(`C${_Row7}: I${_Row7}`);  

                      worksheet.unMergeCells(`C${_Row8}: I${_Row8}`);
                      worksheet.mergeCells(`C${_Row8}: I${_Row8}`);  

                      worksheet.unMergeCells(`G${_Row9}: I${_Row9}`);
                      worksheet.mergeCells(`G${_Row9}: I${_Row9}`);  

                      worksheet.unMergeCells(`C${_Row10}: I${_Row10}`);
                      worksheet.mergeCells(`C${_Row10}: I${_Row10}`);  

                      worksheet.unMergeCells(`C${_Row11}: I${_Row11}`);
                      worksheet.mergeCells(`C${_Row11}: I${_Row11}`);  

                      worksheet.unMergeCells(`C${_Row12}: I${_Row12}`);
                      worksheet.mergeCells(`C${_Row12}: I${_Row12}`);  

                      worksheet.unMergeCells(`C${_Row13}: I${_Row13}`);
                      worksheet.mergeCells(`C${_Row13}: I${_Row13}`);  

                      worksheet.unMergeCells(`A${_Row16}: I${_Row16}`);
                      worksheet.mergeCells(`A${_Row16}: I${_Row16}`);  

                      worksheet.unMergeCells(`E${_Row17}: I${_Row17}`);
                      worksheet.mergeCells(`E${_Row17}: I${_Row17}`);  

                      worksheet.unMergeCells(`E${_Row18}: I${_Row18}`);
                      worksheet.mergeCells(`E${_Row18}: I${_Row18}`);  

                      worksheet.unMergeCells(`G${_Row19}: I${_Row19}`);
                      worksheet.mergeCells(`G${_Row19}: I${_Row19}`);  

                      worksheet.unMergeCells(`E${_Row20}: I${_Row20}`);
                      worksheet.mergeCells(`E${_Row20}: I${_Row20}`);  

                      worksheet.unMergeCells(`C${_Row21}: I${_Row21}`);
                      worksheet.mergeCells(`C${_Row21}: I${_Row21}`);  

                      worksheet.unMergeCells(`C${_Row22}: I${_Row22}`);
                      worksheet.mergeCells(`C${_Row22}: I${_Row22}`);  

                      worksheet.unMergeCells(`A${_Row25}: I${_Row25}`);
                      worksheet.mergeCells(`A${_Row25}: I${_Row25}`);  

                      worksheet.unMergeCells(`C${_Row26}: I${_Row26}`);
                      worksheet.mergeCells(`C${_Row26}: I${_Row26}`); 

                      worksheet.unMergeCells(`C${_Row27}: I${_Row27}`);
                      worksheet.mergeCells(`C${_Row27}: I${_Row27}`); 


                      worksheet.unMergeCells(`C${_Row28}: I${_Row28}`);
                      worksheet.mergeCells(`C${_Row28}: I${_Row28}`); 

                      worksheet.unMergeCells(`C${_Row29}: I${_Row29}`);
                      worksheet.mergeCells(`C${_Row29}: I${_Row29}`); 

                      worksheet.unMergeCells(`C${_Row30}: I${_Row30}`);
                      worksheet.mergeCells(`C${_Row30}: I${_Row30}`); 

                      worksheet.unMergeCells(`C${_Row31}: I${_Row31}`);
                      worksheet.mergeCells(`C${_Row31}: I${_Row31}`); 

                      worksheet.unMergeCells(`A${_Row33}: I${_Row33}`);
                      worksheet.mergeCells(`A${_Row33}: I${_Row33}`); 

                      worksheet.unMergeCells(`C${_Row34}: D${_Row34}`);
                      worksheet.mergeCells(`C${_Row34}: D${_Row34}`); 
                      worksheet.unMergeCells(`E${_Row34}: F${_Row34}`);
                      worksheet.mergeCells(`E${_Row34}: F${_Row34}`); 
                      worksheet.unMergeCells(`G${_Row34}: I${_Row34}`);
                      worksheet.mergeCells(`G${_Row34}: I${_Row34}`); 

                      worksheet.unMergeCells(`C${_Row35}: D${_Row35}`);
                      worksheet.mergeCells(`C${_Row35}: D${_Row35}`); 
                      worksheet.unMergeCells(`E${_Row35}: F${_Row35}`);
                      worksheet.mergeCells(`E${_Row35}: F${_Row35}`); 
                      worksheet.unMergeCells(`G${_Row35}: I${_Row35}`);
                      worksheet.mergeCells(`G${_Row35}: I${_Row35}`); 

                      worksheet.unMergeCells(`C${_Row36}: D${_Row36}`);
                      worksheet.mergeCells(`C${_Row36}: D${_Row36}`); 
                      worksheet.unMergeCells(`E${_Row36}: F${_Row36}`);
                      worksheet.mergeCells(`E${_Row36}: F${_Row36}`); 
                      worksheet.unMergeCells(`G${_Row36}: I${_Row36}`);
                      worksheet.mergeCells(`G${_Row36}: I${_Row36}`); 

                      worksheet.unMergeCells(`C${_Row37}: D${_Row37}`);
                      worksheet.mergeCells(`C${_Row37}: D${_Row37}`); 
                      worksheet.unMergeCells(`E${_Row37}: F${_Row37}`);
                      worksheet.mergeCells(`E${_Row37}: F${_Row37}`); 
                      worksheet.unMergeCells(`G${_Row37}: I${_Row37}`);
                      worksheet.mergeCells(`G${_Row37}: I${_Row37}`); 

                      worksheet.unMergeCells(`C${_Row38}: D${_Row38}`);
                      worksheet.mergeCells(`C${_Row38}: D${_Row38}`); 
                      worksheet.unMergeCells(`E${_Row38}: F${_Row38}`);
                      worksheet.mergeCells(`E${_Row38}: F${_Row38}`); 
                      worksheet.unMergeCells(`G${_Row38}: I${_Row38}`);
                      worksheet.mergeCells(`G${_Row38}: I${_Row38}`); 


                      //insert
                      exceljs.getCellByAddress(that,`D${_Row4}`).value = tmpData["REC_ID"]; 
                      exceljs.getCellByAddress(that,`F${_Row4}`).value = tmpData["CV_RECIEVE_DT"]; 
                      exceljs.getCellByAddress(that,`C${_Row6}`).value = tmpData["REC_NM"];
                      exceljs.getCellByAddress(that,`C${_Row7}`).value = tmpData["SEX"];
                      exceljs.getCellByAddress(that,`C${_Row8}`).value = tmpData["BIRTH_DT"];
                      exceljs.getCellByAddress(that,`C${_Row9}`).value = tmpData["PER_ID"];
                      exceljs.getCellByAddress(that,`E${_Row9}`).value = tmpData["PER_DT"];
                      exceljs.getCellByAddress(that,`G${_Row9}`).value = tmpData["PER_PLACE"];
                      exceljs.getCellByAddress(that,`C${_Row10}`).value = tmpData["PERMANENT_ADDR"];
                      exceljs.getCellByAddress(that,`C${_Row11}`).value = tmpData["PRESENT_ADDR"];
                      exceljs.getCellByAddress(that,`C${_Row12}`).value = tmpData["HAND_PHONE"];
                      exceljs.getCellByAddress(that,`C${_Row13}`).value = tmpData["EMAIL"];
                      exceljs.getCellByAddress(that,`C${_Row17}`).value = tmpData["EDU_TYPE"];
                      exceljs.getCellByAddress(that,`E${_Row17}`).value = tmpData["GRA_SCHOOL"];
                      exceljs.getCellByAddress(that,`C${_Row18}`).value = tmpData["MAJOR"];
                      exceljs.getCellByAddress(that,`E${_Row18}`).value = tmpData["GRA_RESULT"];
                      exceljs.getCellByAddress(that,`C${_Row19}`).value = tmpData["LANG_TYPE"];
                      exceljs.getCellByAddress(that,`E${_Row19}`).value = tmpData["LANG_RESULT"];
                      exceljs.getCellByAddress(that,`G${_Row19}`).value = tmpData["OTHER_LANGUAGE"];
                      exceljs.getCellByAddress(that,`C${_Row20}`).value = tmpData["COMPUTER_SKILL"];
                      exceljs.getCellByAddress(that,`E${_Row20}`).value = tmpData["OTHER_DEGREE"];
                      exceljs.getCellByAddress(that,`C${_Row21}`).value = tmpData["EXPERIENCE_YEAR"];
                      exceljs.getCellByAddress(that,`C${_Row22}`).value = tmpData["REMARK"];
                      exceljs.getCellByAddress(that,`C${_Row26}`).value = tmpData["ORG_NM"];
                      exceljs.getCellByAddress(that,`C${_Row27}`).value = tmpData["POS_TYPE"];
                      exceljs.getCellByAddress(that,`C${_Row28}`).value = tmpData["JOB_TYPE"];
                      exceljs.getCellByAddress(that,`C${_Row29}`).value = tmpData["REC_SALARY"];
                      exceljs.getCellByAddress(that,`C${_Row30}`).value = tmpData["OTHER_REQUEST"];
                      exceljs.getCellByAddress(that,`C${_Row31}`).value = tmpData["INT_ID_NM"];
                      exceljs.getCellByAddress(that,`C${_Row35}`).value = tmpData["INTERVIEW_DT1"];
                      exceljs.getCellByAddress(that,`E${_Row35}`).value = tmpData["INTERVIEW_DT2"];
                      exceljs.getCellByAddress(that,`G${_Row35}`).value = tmpData["INTERVIEW_DT3"];
                      exceljs.getCellByAddress(that,`C${_Row36}`).value = tmpData["RESULT_T1"];
                      exceljs.getCellByAddress(that,`E${_Row36}`).value = tmpData["RESULT_T2"];
                      exceljs.getCellByAddress(that,`G${_Row36}`).value = tmpData["RESULT_T3"];
                      exceljs.getCellByAddress(that,`C${_Row37}`).value = tmpData["REMARK_1"];
                      exceljs.getCellByAddress(that,`E${_Row37}`).value = tmpData["REMARK_2"];
                      exceljs.getCellByAddress(that,`G${_Row37}`).value = tmpData["REMARK_3"];

                      let _posImage = (_endRow * tmpIdx) + 1;
                      console.log("_posImage",_posImage);
                      try { exceljs.insertImage(that, tmpData["IMAGE"].data, exceljs.getCellByAddress(that, `A${_posImage}`)); }catch {}

                      tmpIdx = tmpIdx +1;
                    }

                    
                } 
                else {
                  that.showNotification( "danger", that.$t("no_data_found"), "", 4000 );
                  return;
                }

                //download file excel sau khi xu ly xong
                await exceljs.dowloadWorkbook(that,  report_name);
                return;
                
            }

            ////////////////////////////////////////////////////////

            case "02":{
                excel = [
                  //sheet1
                  {
                      sheet: 1,
                      // insertRange: [
                      //     { range: "A1:J3", data: reportHeader },//header
                      //     //{ range: "A2:V6", proc: "HR_RPT_COMPANY_MONTH_INFO", params:[that.selectedCompany,that.selectedFromDate,that.selectedToDate]  },//header
                      // ],
                      insertRows: [
                          {   
                            startRow: 6, proc: "HR_RPT_1510030_REC_MANAGE", params: p_param, dateColumns: [] , stringColumns: [],
                          }
                        ],
                  },
                ];
                break;
            }

            ////////////////////////////////////////////////////////
            case "03":{
              excel = [
                //sheet1
                {
                    sheet: 1,
                    insertRange: [
                        //{ range: "A1:J3", data: reportHeader },//header
                        { range: "A1:Q3", proc: "HR_RPT_COMPANY_MONTH_INFO", params:[that.selectedCompany,'','']  },//header
                    ],
                    insertRows: [
                        {   
                          startRow: 6, proc: "HR_RPT_1510030_INTERVIEW_LIST", params: p_param, dateColumns: [] , stringColumns: [],
                        }
                      ],
                },
              ];
              break;
          }

          ////////////////////////////////////////////////////////
          case "04":{
                excel = [
                  //sheet1
                  {
                      sheet: 1,
                      insertRange: [
                          //{ range: "A1:J3", data: reportHeader },//header
                          { range: "A1:Q3", proc: "HR_RPT_COMPANY_MONTH_INFO", params:[that.selectedCompany,'','']  },//header
                      ],
                      insertRows: [
                          {   
                            startRow: 7, proc: "HR_RPT_1510030_EXPECT_WORK_LIST", params: p_param, dateColumns: [] , stringColumns: [],
                          }
                        ],
                  },
                ];
                break;
            }
                

          }

      /////////////////////////////////////////////////////////////////          
          if (!report_path) {
            that.showNotification(
              "danger",
              that.$t("please_select_report"),
              "",
              4000
            );
            return;
          }
    
          that.isProcessing = true;
    
          let res = null;
          if (report_extension === ".xlsx") {
            res = await that.$axios.$get("/dso/makereport", {
              responseType: "blob",
              params: { template: report_path, excel: JSON.stringify(excel) },
            });
          } else {
            res = await that.$axios.$get("/dso/makereport", {
              responseType: "blob",
              params: {
                template: report_path,
                doc: JSON.stringify(doc),
                reporttype: "word",
              },
            });
          }
    
          if (res && res.size > 0) {
            that._ExcelSaveAs(res, report_name);
          } else {
            that.showNotification(
              "danger",
              that.$t("fail_to_export_report"),
              "",
              4000
            );
          }
    
          that.isProcessing = false;
    }
};
export default _1510030;