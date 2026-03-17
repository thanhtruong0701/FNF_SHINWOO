let _1031060_ghs = {
    print: async (that, reportInfo, p_search) => {
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        
        let pa = p_search;
        pa.push(that.selectedMonth);

        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;

        let dsoComp = {type: 'grid', selpro: 'HR_RPT_1030050_COMPANY_INFO', para: [ that.user.TCO_COMPANY_PK, that.selectedMonth] };
        let dataComp = await that._dsoCall(dsoComp, 'select', false);

        if(reportInfo["CODE"] == '01') //payment
        {            
            let dso =  {type: 'grid', selpro: 'hr_rpt_1031060_payroll_foreigner_ghs', para: pa };
            let datas = await that._dsoCall(dso, 'select', false);

            if(datas && datas.length <= 0)  {
                that.showNotification("warning", that.$t("no_data_found"), "", 4000);
                return;
            }

            await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
            let worksheet = exceljs.worksheet();
            exceljs.setWorksheet("Sheet1");

            let startRow = 8;
            let totalRow = startRow + datas.length;
            let totalData = {TOTAL_TEXT: "GRAND TOTAL"};
            let netValues = datas.map( q =>  (  isNaN(q["TOTAL_FINAL_NET_RECEIVE_USD"]) ||  q["TOTAL_FINAL_NET_RECEIVE_USD"]== null  ) ? 0 :  q["TOTAL_FINAL_NET_RECEIVE_USD"]  );
            let sumNet = that._Total(netValues);
            let sumNetEng = that._num2EngText(String(sumNet), "USD");
            let header = { NET_ENG: sumNetEng, ...dataComp[0] };

            let keys = Object.keys(datas[0]);
            keys.forEach(key => {
                let vals = datas.map( q =>  (  isNaN(q[key]) ||  q[key]== null  ) ? 0 :  q[key]  );
                let sumVal = that._Total(vals);
                totalData[key] = sumVal;
            })

            exceljs.insertRange(that, "A1:AB21",header );
            exceljs.insertRows(that,startRow, datas);
            exceljs.insertRowData(that, totalRow, totalData);
            worksheet.mergeCells(`A${totalRow}:I${totalRow}`);
            exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
        }

        if(reportInfo["CODE"] == '02') //payment by bank
        {
            let dso =  {type: 'grid', selpro: 'hr_rpt_1031060_payroll_bank_foreigner_ghs', para: pa };
            let datas = await that._dsoCall(dso, 'select', false);

            if(datas && datas.length <= 0)  {
                that.showNotification("warning", that.$t("no_data_found"), "", 4000);
                return;
            }

            await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
            let worksheet = exceljs.worksheet();
            exceljs.setWorksheet("Sheet1");

            let startRow = 10;
            let totalRow = startRow + datas.length;
            let totalData = {TOTAL_TEXT: "TOTAL"};
            let netValues = datas.map( q =>  (  isNaN(q["NET_AMT"]) ||  q["NET_AMT"]== null  ) ? 0 :  q["NET_AMT"]  );
            let sumNet = that._Total(netValues);
            let sumNetEng = that._num2EngText(String(sumNet), "USD");
            let header = { NET_ENG: sumNetEng, ...dataComp[0] };

            let keys = Object.keys(datas[0]);
            keys.forEach(key => {
                let vals = datas.map( q =>  (  isNaN(q[key]) ||  q[key]== null  ) ? 0 :  q[key]  );
                let sumVal = that._Total(vals);
                totalData[key] = sumVal;
            })

            exceljs.insertRange(that, "A1:H22",header );
            exceljs.insertRows(that,startRow, datas);
            exceljs.insertRowData(that, totalRow, totalData);
            worksheet.mergeCells(`A${totalRow}:F${totalRow}`);
            exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
        }

        if(reportInfo["CODE"] == '03') //hisi / insurance report
        {
            let dso =  {type: 'grid', selpro: 'hr_rpt_1031060_hisi_foreigner_ghs', para: pa };
            let datas = await that._dsoCall(dso, 'select', false);

            if(datas && datas.length <= 0)  {
                that.showNotification("warning", that.$t("no_data_found"), "", 4000);
                return;
            }

            await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
            let worksheet = exceljs.worksheet();
            exceljs.setWorksheet("Sheet1");

            let startRow = 11;
            let totalRow = startRow + datas.length;
            let totalData = {};
            let totalRow2 = totalRow + 1;
            let totalData2 = {};
            let header = { ...dataComp[0] };
            
            let keys = Object.keys(datas[0]);
            keys.forEach(key => {
                let vals = datas.map( q =>  (  isNaN(q[key]) ||  q[key]== null  ) ? 0 :  q[key]  );
                let sumVal = that._Total(vals);
                totalData[key] = sumVal;
            })

            /*totalData2 = {
                TOTAL_HEALTH_INS: totalData["HEALTH_INS_2"] + totalData["HEALTH_INS"],
                TOTAL_SOCIAL_INS: totalData["SOCIAL_INS_2"] + totalData["SOCIAL_INS"],
                TOTAL_INS: totalData["INS_COMP_PAY"] 
            }*/
          
            exceljs.insertRange(that, "A1:X13",header );
            exceljs.insertRows(that,startRow, datas);
            exceljs.insertRowData(that, totalRow, totalData);
            //exceljs.insertRowData(that, totalRow2, totalData2);
            exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");

        }




        if(reportInfo["CODE"] == '04') //pit report
        {
            let dso =  {type: 'grid', selpro: 'hr_rpt_1031060_pit_foreigner_ghs', para: pa };
            let datas = await that._dsoCall(dso, 'select', false);

            if(datas && datas.length <= 0)  {
                that.showNotification("warning", that.$t("no_data_found"), "", 4000);
                return;
            }

            await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
            let worksheet = exceljs.worksheet();
            exceljs.setWorksheet("Sheet1");

            let startRow = 9;
            let totalRow = startRow + datas.length;
            let totalData = {};
            let header = { ...dataComp[0] };
            
            let keys = Object.keys(datas[0]);
            keys.forEach(key => {
                let vals = datas.map( q =>  (  isNaN(q[key]) ||  q[key]== null  ) ? 0 :  q[key]  );
                let sumVal = that._Total(vals);
                totalData[key] = sumVal;
            })

          
            exceljs.insertRange(that, "A1:AS8",header );
            exceljs.insertRows(that,startRow, datas);
            exceljs.insertRowData(that, totalRow, totalData);
            //exceljs.insertRowData(that, totalRow2, totalData2);
            exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");

        }


        
    },
  
  }
  
  export default _1031060_ghs;