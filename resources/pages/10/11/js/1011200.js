let _1011200 = {
    print: async (that, reportInfo, param)  => {
        console.log(reportInfo);
        let pa = [... param];
        let excel = [];
        let report_path = reportInfo.REPORT_PATH;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportType = "excel";
        var today = new Date();
        let reportHeader = {
            USER_NAME: that.user.USER_NAME,
            REPORT_DT:String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()

        };
        switch (that.selectedReport) {
            case "01": {
              
                    excel = [
                    //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                                { range: "A1:AL3", data: reportHeader },//header
                            ],
                        insertRows: [
                        {
                            startRow: 6
                            , proc: "HR_RPT_1011200_EMPADDRESS"
                            , params:pa
                            , dateColumns: ["JOIN_DT", "BIRTH_DT","ISSUE_DT"]
                        },
                        ],
                    },
                    ];


                break;
            }  
            default: report_path = ""; break;
        }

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
    if (reportType === "excel") {
        res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
    } else if (reportType === "word") {
        res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(doc), reporttype:"word"  } }  );
        that._DocSaveAs(res,report_name); 
        that.isProcessing = false;
        return;
    }
        if (res && res.size > 0) {
            that._ExcelSaveAs(res, report_name);
        } else {
            that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
        }
    that.isProcessing = false;
    }
    
    
};
export default _1011200;