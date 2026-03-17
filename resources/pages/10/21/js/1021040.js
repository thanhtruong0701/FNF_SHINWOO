import moment from "moment"
let _1021040 = {
    print:async  (that, reportInfo, pa) => {
        let excel = [];
        let report_no = reportInfo.CODE;
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME + ".xlsx";

        var today = new Date();
        let reportHeader = {
            USER_NAME: that.user.USER_NAME,
            MONTH: moment(that.selectedMonth, "YYYYMM").format("MM/YYYY"),
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
        };
        switch(report_no) { 
            case "01": {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [ { range: "A1:AC3", data: reportHeader } ],
                        insertRows: [
                            {
                                startRow: 7
                                , proc: "HR_RPT_1021040_ALE" , params: pa , dateColumns: ["JOIN_DT"] , stringColumns: ["EMP_ID"],
                                total: [ 
                                    { column: null , isDisplay: true , type: "SUM" , text: that.$t("Grand Total:$[1] record(s)") , isMerge: true , isGrandTotal: true , font: { size: 12, bold: true } , merge: { from: 1, to: 6 } },
                                ]
                            }
                        ],
                    },
                ];
            }
        }    
            
        const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });

        if (res && res.size > 0) {
            that._ExcelSaveAs(res, report_name);
        } else {
            that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
        }

        return null;
    }
}
export default _1021040;