import moment from "moment"
let _1021051 = {
    print:async  (that, reportInfo) => {
        let excel = [];
        let report_no = reportInfo.CODE;
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME + ".xlsx";
        let pa = [that.selectedOrg, that.selectedWg, that.selectedNation, that.selectedStatus, that.selectedType, that.selectedDate, that.selectedFromDate, that.selectedToDate, that.selectedWs, that.searchText, that.user.TCO_COMPANY_PK];
        let comp = that.companyList.find(x => x["PK"] == that.selectedCompany );
        var today = new Date();
        let reportHeader = {
            USER_NAME: that.user.USER_NAME,
            FROM_DT: that.selectedType == 1 ? moment(String(that.selectedDate), "YYYYMMDD").format("DD/MM/YYYY") : moment(String(that.selectedFromDate), "YYYYMMDD").format("DD/MM/YYYY"),
            TO_DT: that.selectedType == 1 ? moment(String(that.selectedDate), "YYYYMMDD").format("DD/MM/YYYY") : moment(String(that.selectedToDate), "YYYYMMDD").format("DD/MM/YYYY"),
            REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
        };

        if(report_no == '01') { //working time
            excel = [
                {
                    sheet: 1,
                    insertRange: [ { range: "A2:Z3", data: reportHeader } ],
                    insertRows: [
                        {
                            startRow: 7
                            , proc: "hr_rpt_1020020_wt_nocache" , params: pa , dateColumns: ["JOIN_DT"] , stringColumns: ["EMP_ID"],
                            total: [ 
                                { column: null , isDisplay: true , type: "SUM" , text: that.$t("Grand Total:$[1] record(s)") , isMerge: true , isGrandTotal: true , font: { size: 15, bold: true } , merge: { from: 1, to: 9 } },
                            ]
                        }
                    ],
                },
            ];
        }

        if(report_no == '02') { //incorrect time
            excel = [
                {
                    sheet: 1,
                    insertRange: [ { range: "A2:Z3", data: reportHeader } ],
                    insertRows: [
                        {
                            startRow: 7
                            , proc: "hr_rpt_1020020_inc_nocache" , params: pa , dateColumns: ["JOIN_DT"] , stringColumns: ["EMP_ID"],
                            total: [ 
                                { column: null , isDisplay: true , type: "SUM" , text: that.$t("Grand Total:$[1] record(s)") , isMerge: true , isGrandTotal: true , font: { size: 15, bold: true } , merge: { from: 1, to: 9 } },
                            ]
                        }
                    ],
                },
            ];
        }

        if(report_no == '03') { //absence time
            excel = [
                {
                    sheet: 1,
                    insertRange: [ { range: "A2:Z3", data: reportHeader } ],
                    insertRows: [
                        {
                            startRow: 7
                            , proc: "hr_rpt_1020020_abs_nocache" , params: pa , dateColumns: ["JOIN_DT", "ABSENCE_DT"] , stringColumns: ["EMP_ID"],
                            total: [ 
                                { column: null , isDisplay: true , type: "SUM" , text: that.$t("Grand Total:$[1] record(s)") , isMerge: true , isGrandTotal: true , font: { size: 15, bold: true } , merge: { from: 1, to: 9 } },
                            ]
                        }
                    ],
                },
            ];
        }

        if(that.selectedReport == "ALL") {
            if(comp["PARTNER_ID"] == "GHS"){
                report_path = "report/10/20/ghs/1020020_Attendance&Absence_ghs.xlsx";
            }else{
                report_path = "report/10/20/standard/1020020_Attendance&Absence.xlsx";
            }
            report_name = "Attendance&Absence"+ that.user.USER_ID+".xlsx";
            excel = [
                {
                    sheet: 1,
                    insertRange: [ { range: "A2:Z4", data: reportHeader } ],
                    insertRows: [
                        {
                            startRow: 7
                            , proc: "hr_rpt_1020020_all_nocache" , params: pa , dateColumns: ["JOIN_DT", "WORK_DT"] , stringColumns: ["EMP_ID"],
                            total: [ 
                                { column: null , isDisplay: true , type: "SUM" , text: that.$t("Grand Total:$[1] record(s)") , isMerge: true , isGrandTotal: true , font: { size: 15, bold: true } , merge: { from: 1, to: 9 } },
                            ]
                        }
                    ],
                },
            ];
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
export default _1021051;