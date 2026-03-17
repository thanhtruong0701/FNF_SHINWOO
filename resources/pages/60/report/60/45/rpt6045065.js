import moment from "moment"
let _6045065 = {
    print:async  (that, reportInfo) => {
        let excel = [];
        let report_no = reportInfo.CODE;
        let report_path = reportInfo.VAL2;
        let report_name = reportInfo.VAL3 + ".xlsx";
        let url_path = report_path + "/" + report_name;
        console.log(that);
        let pa = [that.sel_Company, that.sel_BizPlace, that.from_date, that.to_date, that.TAC_ABACCTCODE_PK, that.THR_EMPLOYEE_PK, that.sel_Status, that.sel_Currency];
        let company_info = that.companyList.find(x => x["PK"] == that.sel_Company );
        var today = new Date();

        let reportHeader = {
            USER_NAME: that.user.USER_NAME,
            P_COMP_ID: company_info.PARTNER_ID, P_COMP_NM: company_info.TEXT, 
            P_COMP_TAX: company_info.TAX_CODE, P_COMP_ADD: company_info.ADDR1,
            DATE: moment(String(that.from_date), "YYYYMMDD").format("DD/MM/YYYY") + ' ~ ' + moment(String(that.to_date), "YYYYMMDD").format("DD/MM/YYYY"),
            REPORT_DT: 'Lập ngày ' + String(today.getDate()).padStart(2, '0') + ' tháng ' + String(today.getMonth() + 1).padStart(2, '0') + ' năm ' + today.getFullYear()
        };
        
        let hiddenCols = [];
        if(that.sel_AmtType == '2') //book
        {
            hiddenCols.push(14);
            hiddenCols.push(13);
            hiddenCols.push(6);
            hiddenCols.push(5);
        }
        if(that.sel_AmtType == '3') //trans
        {
            hiddenCols.push(16);
            hiddenCols.push(15);
            hiddenCols.push(5);
            hiddenCols.push(7);
        }
        console.log(pa);
        if(report_no == 'AS') { //working time
            excel = [
                {
                    sheet: 1,
                    insertRange: [ { range: "A1:Z12", data: reportHeader } ],
                    insertRows: [
                        {
                            startRow: 9, proc: "AC_RPT_6045065_AS_FORM" , params: pa , stringColumns: ["EMP_ID","FULL_NAME",],
                            subStyle: { font: { bold: true, size: 11, isMerge: true , merge: { from: 1, to: 3 }, }, 
                                fill: {
                                    type: 'pattern',
                                    pattern:'solid',
                                    fgColor : {}, // argb: 'd6d6d6'
                                    bgColor : {}
                            } },
                        }
                    ],
                    hideColumns: hiddenCols
                },
            ];
        }
        const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: url_path, excel: JSON.stringify(excel) } });

        if (res && res.size > 0) {
            that._ExcelSaveAs(res, report_name);
        } else {
            that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
        }
        return null;
    }
}
export default _6045065;