let _1031060 = {
  print: async (that, reportInfo, p_search) => {
      let pa = p_search;
      pa.push(that.selectedMonth);
      let companyList = await that._getCompany();
      let company = companyList.find(x => x["PK"] == that.selectedCompany);

      let excel = [];
      let report_no = reportInfo["CODE"];
      let report_path = reportInfo.REPORT_PATH;
      let report_extension = reportInfo.EXTENSION;
      let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
      var today = new Date();
      let reportHeader = {
        USER_ID: that.user.USER_ID,
        FROM_DT: that.selectedFromDate ,
        TO_DT: that.selectedToDate,
        REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
      };
      switch(report_no) { 
        case "01": {
          
          excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                { range: "A1:BY3", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,'')] },//header
              ],
              insertRows: [
                {   
                  sequence: "continue",
                  startRow: 7, proc: "HR_RPT_1031060_FOREIGNER_SAL", params: [...pa], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                  total: [
                    {   column: "ORG", isDisplay: false, type: "SUM", text: "Total $[0]: $[1] record(s) ", isMerge: true  },
                    {   column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true }, merge:{ from:1, to:4 },  fill: { type: 'pattern', pattern:'solid',  fgColor:{argb:'f9ffa8'},  bgColor:{argb:'f9ffa8'}}    },
                  ]
                },
              ],
              
            },
          ];
          break;
        }
        case "02": {
          if (company["PARTNER_ID"] == "SP") {
            excel = [
             //sheet1
             {
               sheet: 1,
               insertRange: [
                 { range: "A1:AH18", proc: "HR_RPT_1030050_COMPANY_INFO2", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,''), that.exchangeRate]  },//header
               ],
               insertRows: [
                 {   
                   sequence: "break",
                   startRow: 12, proc: "HR_RPT_1031060_PAY_PAYMENT_SP", params: [...pa] ,
                   total: [
                     {   column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 12, bold: true } , merge: { from: 1, to: 4 }  }, //"Grand total: $[1] record(s) "
                   ]
                 }
               ],
             },
             {
               sheet: "Sheet2",
               insertRange: [
                { range: "A1:I12", proc: "HR_RPT_1030050_COMPANY_INFO2", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,''), that.exchangeRate]  },//header
               ],
               insertRows: [
                 {   
                   startRow: 8, proc: "HR_RPT_1030060_PAYMENT_BANK_1", params: [...pa],
                   sumColumn:["NET_AMT"],
                   total: [
                    {   column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 12, bold: true } , merge: { from: 1, to: 2 }  }, //"Grand total: $[1] record(s) "
                  ]
                 }
               ],

             },
             {
              sheet: "bank",
              insertRows: [
                {   
                  startRow: 2, proc: "HR_RPT_1030060_PAYMENT_BANK_1", params: [...pa],
                 
                }
              ],

            },
            
           ];
          }else{
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:BG20", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,'')]  },//header
                ],
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 13, proc: "HR_RPT_1031060_PAYROLL_FOR", params: [...pa], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                    total: [
                      //{   column: "DIV", isDisplay: true, type: "SUM", text:  that.$t("total") + " $[0] $[1] Employee(s)"  , isMerge: false, merge: { from: 2, to: 8 }    }, //"Total $[0]: $[1] record(s) "
                      {   column: null, isDisplay: true, type: "SUM", text: that.$t("grand_total") + " $[1] Employee(s)" 
                          , isMerge: true
                          , isGrandTotal: true 
                          , font: {  name:'Times New Roman', size: 16, bold: true } 
                          , merge: { from: 1, to: 5 }  
                          , fill: {
                            type: 'pattern',
                            pattern:'solid',
                            fgColor:{ argb: 'f5ff96'}, 
                            bgColor:{ argb: 'f5ff96'}
                          }
                      }, //"Grand total: $[1] record(s) "
                    ]
                  },
                ],
                
              },
            ];
          }
          break;
        }
        case "03": {
          if (company["PARTNER_ID"] == "SP") {
             excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:I21", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,'')]  },//header
                ],
                insertRows: [
                  {   
                    sequence: "break",
                    startRow: 10, proc: "HR_RPT_1030060_PAYMENT_BANK", params: [...pa] ,
                    total: [
                      {   column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 4 }  }, //"Grand total: $[1] record(s) "
                    ]
                  }
                ],
              },
              {
                sheet: "T1-2",
                insertRange: [
                  { range: "A1:I21", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,'')]  },//header
                ],
                insertRows: [
                  {   
                    startRow: 7, proc: "HR_RPT_1030060_PAYMENT_BANK_1", params: [...pa],
                  }
                ],
              },
             
            ];
          } else {
            excel = [
              //sheet1
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:AE12", proc: "HR_RPT_1030050_COMPANY_INFO2", params: [that.selectedCompany, that.selectedMonth.replace(/[^0-9]/g,''), that.exchangeRate]  },//header
                ],
                insertRows: [
                  {   
                    sequence: "continue",
                    startRow: 8, proc: "HR_RPT_1031060_FOREIGNER_SALARY", params: [...pa], imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                    total: [
                      {   column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true }, merge:{ from:1, to:6 },  fill: { type: 'pattern', pattern:'solid',  fgColor:{argb:'f9ffa8'},  bgColor:{argb:'f9ffa8'}}    },
                    ]
                  },
                ],
                
              },
            ];
            break;
          }
          
        }

      }
      
      if(!report_path) {
        that.showNotification( "danger", that.$t("please_select_report"), "", 4000 );
        return;
      }

      that.isProcessing = true;

      const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
      if(res && res.size > 0){
        that._ExcelSaveAs(res, report_name); 
      } else {
        that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
      }
      that.isProcessing = false;
  },

}

export default _1031060;