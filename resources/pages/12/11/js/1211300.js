let _1211300 = {
    print: async (that, p_param) =>{
        let pa =[...p_param];
        let report_path = "report/12/11/1211300_statistics.xlsx";
        let reportHeader = {};
        let excel = [];
        var today = new Date();
        let header123 =[];
        let headerRows =["Organization ","Total Employee",];
        

        
        reportHeader={
            NAME_RP: that.selectedSetColumn,
            USER_NAME: that.user.USER_NAME,
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear(),
        };
        switch (that.selectedSetColumn) {
            case 'EDUCATION':
                let v = that.educationList;
                for (let i = 0; i < v.length; i++) {
                    headerRows.push(that.educationList[i].NAME)
                    
                }
                headerRows.push("Total")
                header123.push(headerRows)

                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:C4", data: reportHeader },//header
                        ],
                        insertHeader: [
                            {
                                startRow: 5,
                                column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                data: header123,
                            },
                        ],
                        insertRows: [
                            {
                            startRow: 6,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_STATISTIC_EDUCATION",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
            break;
            case 'ETHNIC':
                 header123 = []
                 headerRows =["Organization ","Total Employee",]
                let b = that.ethnicList;
                for (let i = 0; i < b.length; i++) {
                    headerRows.push(that.ethnicList[i].NAME)
                    
                }
                headerRows.push("Total")
                header123.push(headerRows)
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:C4", data: reportHeader },//header
                        ],
                        insertHeader: [
                            {
                                startRow: 5,
                                column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                data: header123,
                            },
                        ],
                        insertRows: [
                            {
                            startRow: 6,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_STATISTIC_ETHNIC",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
            break;
            case 'RELIGION':
                 header123 = []
                 headerRows =["Organization ","Total Employee",]
                let n = that.religionList;
                for (let i = 0; i < n.length; i++) {
                    headerRows.push(that.religionList[i].NAME)
                    
                }
                headerRows.push("Total")
                header123.push(headerRows)
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:C4", data: reportHeader },//header
                        ],
                        insertHeader: [
                            {
                                startRow: 5,
                                column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                data: header123,
                            },
                        ],
                        insertRows: [
                            {
                            startRow: 6,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_STATISTIC_RELIGION",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
            break;
            case 'JOB':
                 header123 = []
                 headerRows =["Organization ","Total Employee",]
                let m = that.jobList;
                for (let i = 0; i < m.length; i++) {
                    headerRows.push(that.jobList[i].NAME)
                    
                }
                headerRows.push("Total")
                header123.push(headerRows)
                 excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:C4", data: reportHeader },//header
                        ],
                        insertHeader: [
                            {
                                startRow: 5,
                                column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                data: header123,
                            },
                        ],
                        insertRows: [
                            {
                            startRow: 6,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_STATISTIC_JOB",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
                
            break;
            default:
                 header123 = []
                 headerRows =["Organization ","Total Employee",]
                let k = that.positionList;
                for (let i = 0; i < k.length; i++) {
                    headerRows.push(that.positionList[i].NAME)
                    
                }
                headerRows.push("Total")
                header123.push(headerRows)
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:C4", data: reportHeader },//header
                        ],
                        insertHeader: [
                            {
                                startRow: 5,
                                column: "A", // cái này để copy cell+style ra cho nhung cot phia sau
                                merge: "row",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                data: header123,
                            },
                        ],
                        insertRows: [
                            {
                            startRow: 6,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_STATISTIC_POSITION",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
                break;
        }

        
        const res = await that.$axios.$get("/dso/makereport", {
        responseType: "blob",
        params: { template: report_path, excel: JSON.stringify(excel) },
        });

        let file_nm =
            "rpt_1011090_statistics" + "_" + that.user.USER_ID + ".xlsx";
        if (res && res.size > 0) {
            that._ExcelSaveAs(res, file_nm);
        } else {
            that.showNotification(
            "danger",
            that.$t("fail_to_export_report"),
            "",
            4000
            );
        }
        return excel;
    },
    print1: async (that, reportInfo, p_param) => {
        let pa = [...p_param];
       
        let excel = [];
        let doc = {};
        let reportType = "excel";
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+reportInfo.EXTENSION;
        let report_extension = reportInfo.EXTENSION;
        let reportHeader = {};
        var today = new Date();
        reportHeader = {
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
          };
          switch (report_no) {
            case "01": {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                        { range: "A1:N3", data: reportHeader }, //header
                        ],
                        insertRows: [
                            {
                                startRow: 5,
                                proc: "HR_RPT_1211300_D_A_Employee",
                                params: pa,
                                dateColumns: ["JOIN_DT", "BEGIN_CONTRACT", "END_CONTRACT", "BIRTH_DT"],
                                stringColumns: ["EMP_ID"],
                            },
                        ],
                    },
                ];

                break;
            }
            default: report_path = ""; break;
        }
      
        const res = await that.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: { template: report_path, excel: JSON.stringify(excel) },
        });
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
    },
    print2: async (that, reportInfo, p_param) => {
        let pa = [...p_param];
       
        let excel = [];
        let doc = {};
        let reportType = "excel";
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+reportInfo.EXTENSION;
        let report_extension = reportInfo.EXTENSION;
        let reportHeader = {};
        var today = new Date();
        reportHeader = {
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
          };
          switch (report_no) {
            case "01": {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                        { range: "A1:N3", data: reportHeader }, //header
                        ],
                        insertRows: [
                            {
                                startRow: 5,
                                proc: "HR_RPT_1211300_Period",
                                params: pa,
                                dateColumns: ["JOIN_DT", "BEGIN_CONTRACT", "END_CONTRACT", "BIRTH_DT"],
                                stringColumns: ["EMP_ID"],
                            },
                        ],
                    },
                ];

                break;
            }
            default: report_path = ""; break;
        }
      
        const res = await that.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: { template: report_path, excel: JSON.stringify(excel) },
        });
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
    },
    print6: async (that, reportInfo, p_param) => {
        let pa = [...p_param];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+reportInfo.EXTENSION;
        let reportHeader = {};
        let excel = [];
        var today = new Date();


        
        reportHeader={
            YEAR : that.selectedYear6,
            USER_NAME: that.user.USER_NAME,
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear(),
        };
          switch (report_no) {
            case '01':

                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:N3", data: reportHeader },//header
                        ],
                        insertRows: [
                            {
                            startRow: 5,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_1211300_Yearthly",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
            break;
            case '02':
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:N3", data: reportHeader },//header
                        ],
                        insertRows: [
                            {
                            startRow: 5,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_1211300_Yearly_New_emp",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
            break;
            case '03':
                excel = null;
                let startRow = 7;
                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }
                await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
                let _worksheet = exceljs.worksheet();
                const dso = {
                    type: 'list',
                    selpro: 'HR_RPT_1211300_CON_OT_EMP',
                    para: pa
                };
                let _datas = await that._dsoCall(dso, 'select', false);
                let groupODetail = Array.from( new Set(   Array.from( _datas, x => x["DIV_NM"] )  
                ) );
                const dso2 = {
                    type: 'list',
                    selpro: 'HR_RPT_1211300_TOTAL_EMPLOYEE',
                    para: pa
                };
                let _datas2 = await that._dsoCall(dso2, 'select', false);
                let groupODetail2 = Array.from( new Set(   Array.from( _datas2, x => x["DIV_NM"] )  
                ) );
                if(_datas.length > 0){
                    for(let i = 0; i < _datas.length + _datas2.length+5 + groupODetail.length*2 +1; i++) {
                       if(i > 0){
                           exceljs.copyRow(startRow + i, startRow, 'c');
                       }

                    }
                }
                let mangTotal=[];
                for (let i = 0; i < groupODetail2.length; i++) {
                    let DivDatas2 = _datas2.filter( q => q["DIV_NM"] == groupODetail2[i]);
	                let groupDept2 = Array.from( new Set(   Array.from( DivDatas2, x => x["DIV_NM"] )) );
                    for (let over_time2 = 0; over_time2 < groupDept2.length; over_time2++) {
                        let deptDatas2 = DivDatas2.filter( q => q["DIV_NM"] == groupDept2[over_time2]);
                        
                        for (let index1 = 0; index1 < deptDatas2.length; index1++) {
                            mangTotal.push(deptDatas2[index1])
                        }
                    }
                }

                let rowHeader2 = _worksheet.getRow(2);
                rowHeader2.getCell(1).font  = { size: 20, bold: true};
                rowHeader2.getCell(1).value  = ' THỐNG KẾ SỐ GIỜ TĂNG CA TRONG NĂM ' +  that.selectedYear6;
                let rowHeader3 = _worksheet.getRow(3);
                rowHeader3.getCell(1).font  = { size: 16, bold: false};
                rowHeader3.getCell(1).value  = ' OVERTIME & NIGHT SHIFT ALLOWANCE CONCLUSION REPORT  IN ' +  that.selectedYear6;

                let rowHeader4 = _worksheet.getRow(4);
                rowHeader4.getCell(2).value  = that.user.USER_NAME;

                let rowHeader5 = _worksheet.getRow(5);
                rowHeader5.getCell(2).value  =  String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear();
                rowHeader5.getCell(11).value  = that.selectedYear6;
                let sum1={};
                let sum2={};
                let sum3={};

                for (let i = 0; i < groupODetail.length; i++) {
                     _worksheet.mergeCells(startRow,1,startRow,14);

                    let row1 = _worksheet.getRow(startRow);
                    row1.getCell(1).alignment = { horizontal: 'left' };
                    row1.getCell(1).font  = { size: 13, bold: true};
                    let DivDatas = _datas.filter( q => q["DIV_NM"] == groupODetail[i]);
	                let groupDept = Array.from( new Set(   Array.from( DivDatas, x => x["DIV_NM"] )) );
                    row1.getCell(1).value  = groupODetail[i];
                    startRow = startRow+1;    
                    for (let over_time = 0; over_time < groupDept.length; over_time++) {
                        let deptDatas = DivDatas.filter( q => q["DIV_NM"] == groupDept[over_time]);
                        let sum = {}; 
                        let sum4 = {}
 
                        for (let index = 0; index < deptDatas.length; index++) {
                            _worksheet.getRow(startRow);
                            let _DetailData = deptDatas[index];
                            
                            for(let _j = 1; _j <= 14; _j++ ) {
                                let _cell = exceljs.getCellByIndex(that, startRow, _j);
                                if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                                  try {
                                    if(!sum.hasOwnProperty(_cell.value)) {
                                        sum[_cell.value] = 0;
                                    }
                                    if(!sum1.hasOwnProperty(_cell.value)) {
                                        sum1[_cell.value] = 0;
                                    }
                                    sum[_cell.value]+=_DetailData[`${_cell.value}`];
                                    sum1[_cell.value]+=sum[`${_cell.value}`];
                                    _cell.value = _DetailData[`${_cell.value}`];
                                    
                                  } catch(e) {
                                    //console.log(e.message);
                                  }
                                }
                            }
                            
                            startRow = startRow+1;
                        }
                        
                        let row3 = _worksheet.getRow(startRow);
                        row3.getCell(1).value  =' Total ' + groupODetail[i];    
                        for(let _j = 2; _j <= 14; _j++ ) {
                            let _cell = exceljs.getCellByIndex(that, startRow, _j);
                            if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                              try {
                                _cell.value = sum[`${_cell.value}`];
                              } catch(e) {
                                //console.log(e.message);
                              }
                            }
                        }
                        startRow = startRow+1;  

                        let row4 = _worksheet.getRow(startRow);
                        row4.getCell(1).value  =  ' Employee OT ' + groupODetail[i]
                        let _DetailData2 = mangTotal[over_time];    
                        for(let _j = 2; _j <= 14; _j++ ) {
                            let _cell = exceljs.getCellByIndex(that, startRow, _j);
                            if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                              try {
                                if(!sum2.hasOwnProperty(_cell.value)) {
                                    sum2[_cell.value] = 0;
                                  }
                                _cell.value = _DetailData2[`${_cell.value}`];
                                sum2[_cell.value]+=_DetailData2[`${_cell.value}`];
                              } catch(e) {
                                console.log(e.message);
                              }
                            }
                        }
                        startRow = startRow+1;  
                        for(let _j = 2; _j <= 14; _j++ ) {
                            let _cell = exceljs.getCellByIndex(that, startRow, _j);
                            if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                              try {
                                if(!sum4.hasOwnProperty(_cell.value)) {
                                    sum4[_cell.value] = 0;
                                }
                                if (_DetailData2[`${_cell.value}`] == 0) {
                                    sum4[_cell.value]+= 1;
                                } else {
                                   
                                    sum4[_cell.value]+=_DetailData2[`${_cell.value}`];
                                }
                              } catch(e) {
                                console.log(e.message);
                              }
                            }
                        }
                        let row5 = _worksheet.getRow(startRow); 

                        row5.getCell(1).value  =  ' Average ' + groupODetail[i]
                        for(let _j = 2; _j <= 14; _j++ ) {
                            let _cell = exceljs.getCellByIndex(that, startRow, _j);
                            if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                              try {
                                if(!sum3.hasOwnProperty(_cell.value)) {
                                    sum3[_cell.value] = 0;
                                }
                                    _cell.value = sum[`${_cell.value}`]/ sum4[`${_cell.value}`];
                                    sum3[_cell.value]+=( sum[`${_cell.value}`]/ sum4[`${_cell.value}`]);
                              } catch(e) {
                                console.log(e.message);
                              }
                            }
                        }

                   

                        startRow = startRow+1; 
                        //nếu nó bằng 0
                        for (let q = 1; q <= 14; q++) {
                            row3.getCell(q).fill = {
                                type: 'pattern',
                                pattern:'solid',
                                fgColor:{argb:'C0C0C0'},
                                bgColor:{argb:'C0C0C0'}
                              };
                            row4.getCell(q).fill = {
                                type: 'pattern',
                                pattern:'solid',
                                fgColor:{argb:'C0C0C0'},
                                bgColor:{argb:'C0C0C0'}
                            };
                            row5.getCell(q).fill = {
                                type: 'pattern',
                                pattern:'solid',
                                fgColor:{argb:'C0C0C0'},
                                bgColor:{argb:'C0C0C0'}
                            };
                        }

                        
                    }
                  
                }
                let row6 = _worksheet.getRow(startRow);
                row6.getCell(1).value  =' GRAND TOTAL '
                for(let _j = 2; _j <= 14; _j++ ) {
                    let _cell = exceljs.getCellByIndex(that, startRow, _j);
                    if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                      try {
                       
                            _cell.value = sum1[`${_cell.value}`];
                           
                      } catch(e) {
                        console.log(e.message);
                      }
                    }
                }
               
                startRow = startRow+1;
                
                let row7 = _worksheet.getRow(startRow);
                row7.getCell(1).value  =' GRAND TOTAL EMPLOYEE OT ' 
                for(let _j = 2; _j <= 14; _j++ ) {
                    let _cell = exceljs.getCellByIndex(that, startRow, _j);
                    if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                      try {
                       
                            _cell.value = sum2[`${_cell.value}`];
                           
                      } catch(e) {
                        console.log(e.message);
                      }
                    }
                }
                startRow = startRow+1;   

                let row8 = _worksheet.getRow(startRow);
                row8.getCell(1).value  =' GRAND TOTAL AVERAGE ' 
                for(let _j = 2; _j <= 14; _j++ ) {
                    let _cell = exceljs.getCellByIndex(that, startRow, _j);
                    if(_cell.value != "" && _cell.value !=null && isNaN(_cell.value)) {
                      try {
                       
                            _cell.value = sum3[`${_cell.value}`];
                           
                      } catch(e) {
                        console.log(e.message);
                      }
                    }
                }
                startRow = startRow+1;  
                for (let q = 1; q <= 14; q++) {
                    row6.getCell(q).fill = {
                        type: 'pattern',
                        pattern:'solid',
                        fgColor:{argb:'C0C0C0'},
                        bgColor:{argb:'C0C0C0'}
                      };
                    row7.getCell(q).fill = {
                        type: 'pattern',
                        pattern:'solid',
                        fgColor:{argb:'C0C0C0'},
                        bgColor:{argb:'C0C0C0'}
                    };
                    row8.getCell(q).fill = {
                        type: 'pattern',
                        pattern:'solid',
                        fgColor:{argb:'C0C0C0'},
                        bgColor:{argb:'C0C0C0'}
                    };
                }
                await exceljs.dowloadWorkbook(that, reportInfo.NAME+ that.user.USER_ID + ".xlsx");

            break;
            default:
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:N3", data: reportHeader },//header
                        ],
                        insertRows: [
                            {
                            startRow: 5,
                            by: "index",
                            column: "A", 
                            proc: "HR_RPT_1211300_Resign_Yearly",
                            params: pa,
                            },
                            
                        ],
                    },
                ];
            break;
            //
        }
        if(excel == null) return;
      
        const res = await that.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: { template: report_path, excel: JSON.stringify(excel) },
        });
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
    },
}
export default _1211300;