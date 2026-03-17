import moment from "moment"
let _1021080 = {
    print:async  (that, reportInfo, pa) => {
        let excel = [];
        let report_no = reportInfo.CODE;
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME + ".xlsx";

        var today = new Date();
        let reportHeader = {
            USER_NAME: that.user.USER_NAME,
            FROM: moment(that.selectedFrom, "YYYYMMDD").format("DD/MM/YYYY"),
            TO: moment(that.selectedTo, "YYYYMMDD").format("DD/MM/YYYY"),
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
        };
        switch(report_no) { 
            case "01": {
                excel = [
                    //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:R2", proc: "HR_RPT_1021080_COMPANY_INFO", params: [that.selectedOrg, that.selectedFrom, that.selectedTo], imageColumns: ["COMP_PHOTO"] },//header
                        ],
                        insertRows: [
                            {
                                startRow: 5
                                , proc: "HR_RPT_1021080_WORKING_RATE" , params: pa , dateColumns: ["WORK_DT"],
                                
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
export default _1021080;