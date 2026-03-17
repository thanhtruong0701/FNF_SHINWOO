let _1011060 = {
    print: async (that, reportInfo)  => {
        if (that.selectedAppFrom == null || that.selectedAppTo== null) {
            that.selectedAppFrom = '', that.selectedAppTo = ''
        }
        let pa = [that.selectedOrg, that.selectedWg, that.selectedEmployeeType, that.selectedJob, that.selectedPosition, that.selectedEdu,
            that.selectedOrgOld, that.selectedWgOld, that.selectedEmployeeTypeOld, that.selectedJobOld, that.selectedPositionOld, that.selectedEduOld,
            that.selectedNation, that.selectedStatus, that.searchText, that.selectedAppFrom, that.selectedAppTo];
        let excel = [];
        let doc = {};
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
                                { range: "A1:W6", data: reportHeader },//header
                            ],
                        insertRows: [
                        {
                            startRow: 9
                            , proc: "HR_RPT_1011060_APP_EMP"
                            , params:pa
                            , dateColumns: ["JOIN_DT","APPOINT_DATE","APPROVE_DT"]
                            , stringColumns: ["EMP_ID","OLD_SALARY_TYPE","OLD_TCO_ORG_PK","OLD_THR_WG_PK","OLD_EMPLOYEE_TYPE","OLD_JOB_TYPE","OLD_POS_TYPE","OLD_EDU_TYPE","OLD_MANAGER_PK","NEW_TCO_ORG_PK","NEW_THR_WG_PK","NEW_EMPLOYEE_TYPE","NEW_JOB_TYPE","NEW_POS_TYPE","NEW_EDU_TYPE","NEW_THR_WG_PK","SALARY_TYPE","APPOINT_DATE","APPROVE_DT","DESCRIPTION"],
                            total:
                                [
                                    {
                                        column: null
                                        , isDisplay: true
                                        , type: "SUM"
                                        , text: that.$t("Total:$[1] CASE(S)")
                                        , isMerge: true
                                        , isGrandTotal: true
                                        , font: { size: 15, bold: true }
                                        , merge: { from: 1, to: 14 }
                                    },
                                ]
                        },
                        ],
                    },
                    ];


                break;
            }
            case "02":{
                 reportType = "word"
                 let datas =!!that.$refs.idGrid.onSelectedData(false) ? that.$refs.idGrid.onSelectedData(false) : [];
                if (datas && !Array.isArray(datas)) {
                    datas = [datas];
                } 

                if(datas?.length <=0 ) {
                    that.showNotification("warning", that.$t("please_select_data"), '');
                    return;
                }



                doc ={
                        KEY: "TCO_COMPANY_PK",
                        proc: "HR_rpt_1011060_APP_EMP_DOC",
                        params: [...pa,datas.join(",")],
                        details: {
                            EMPLOYEE: {
                                proc: "HR_rpt_1011060_APP_EMP_DOC_D",
                                params: [...pa,datas.join(",")],
                            }
                        },
                    }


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
    },
    print2: async (that, reportInfo)  => {
        if (that.selectedAppFrom2 == null || that.selectedAppTo2 == null) {
            that.selectedAppFrom2 = '', that.selectedAppTo2 = ''
        }
        let pa = [that.selectedOrg2, that.selectedWg2, that.selectedEmployeeType2, that.selectedJob2, that.selectedPosition2, that.selectedEdu2,
            that.selectedOrgOld2, that.selectedWgOld2, that.selectedEmployeeTypeOld2, that.selectedJobOld2, that.selectedPositionOld2, that.selectedEduOld2,
            that.selectedNation2, that.selectedStatus2, that.searchText2, that.selectedAppFrom2, that.selectedAppTo2];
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
                                { range: "A1:W6", data: reportHeader },//header
                            ],
                        insertRows: [
                        {
                            startRow: 9
                            , proc: "HR_RPT_1011060_APP_HIS"
                            , params:pa
                            , dateColumns: ["JOIN_DT"]
                            , stringColumns: ["EMP_ID","OLD_SALARY_TYPE","OLD_TCO_ORG_PK","OLD_THR_WG_PK","OLD_EMPLOYEE_TYPE","OLD_JOB_TYPE","OLD_POS_TYPE","OLD_EDU_TYPE","OLD_MANAGER_PK","NEW_TCO_ORG_PK","NEW_THR_WG_PK","NEW_EMPLOYEE_TYPE","NEW_JOB_TYPE","NEW_POS_TYPE","NEW_EDU_TYPE","NEW_THR_WG_PK","SALARY_TYPE","APPOINT_DATE","APPROVE_DT","DESCRIPTION"],
                            total:
                                [
                                    {
                                        column: null
                                        , isDisplay: true
                                        , type: "SUM"
                                        , text: that.$t("Total:$[1] CASE(S)")
                                        , isMerge: true
                                        , isGrandTotal: true
                                        , font: { size: 15, bold: true }
                                        , merge: { from: 1, to: 14 }
                                    },
                                ]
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
    }
    if (res && res.size > 0) {
        that._ExcelSaveAs(res, report_name);
    } else {
        that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
    }
    that.isProcessing = false;
    }
    
};
export default _1011060;