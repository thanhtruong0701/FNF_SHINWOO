import moment from "moment"
let companyList = [];
let company = null;
let companyjs = null;
let reportList = [];
let reportDefault = [];
let reportCompany = [];
let _1211040 = {
    getReportList: async(that) =>{
        await prepareCommonData(that);
        let reports = [];
        reportDefault = await that._getReportList(that.menu_id, '', that.selectedCompany);
        
        //check xem co file report js cho cty ko
        try {
            companyjs = require(`@/report/12/11/${(company["PARTNER_ID"]?.toLowerCase())}/${that.menu_id}_${(company["PARTNER_ID"]?.toLowerCase()) }.js`); //report/10/31/ghs/1031050_ghs.js
            companyjs =  companyjs.default; //do export ra default;
            reportCompany = await companyjs.getReportList(that);
        } catch (e) {
            console.log('11',e.message);
        }

        reports = [...reportDefault, ...reportCompany];

        reportList = [...reports];
		reportList = reportList.sort((a, b) => (Number(a.CODE) > Number(b.CODE)) ? 1 : -1)

        return reportList;
    }, 
    
    print: async (that, reportInfo, p_search) => {
        let p_param = [...p_search];
        p_param.push(that.selectedWG);
        p_param.push(that.selectedWS);
        p_param.push(that.selectedFromDate);
        p_param.push(that.selectedToDate);
        p_param.push(that.selectedType);
        let excel = [];
        let doc = {};
        let reportType = "excel";
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME + (reportInfo.EXTENSION ? reportInfo.EXTENSION : ".xlsx");
        let reportHeader = {};
        var today = new Date();
        reportHeader = {
            USER_NAME: that.user.USER_NAME,
            FROM_DT: that.selectedFromDate,
            TO_DT: that.selectedToDate,
            REPORT_DT:String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
          };
          switch (report_no) {
            case "01": {
                excel = [
                    {
                    sheet: 1,
                    insertRange: [
                    { range: "A1:T4", data: reportHeader }, //header
                    ],
                    insertRows: [
                        {
                            startRow: 7,
                            proc: "HR_RPT_1211040_TIME_SUMMARY",
                            params: p_param,
                            dateColumns: ["JOIN_DT", "DIS_DT", "START_DT", "END_DT"],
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
    print2: async (that, reportInfo, p_search) => {
        let p_param = [...p_search];
        p_param.push(that.selectedYear3);
        p_param.push(that.selectedOpt3);
        p_param.push(that.selectedFilter3);
        p_param.push(that.selectedFromValue3);
        p_param.push(that.selectedToValue3);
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
            USER_NAME: that.user.USER_NAME,
            FROM_DT: that.selectedFromDate,
            TO_DT: that.selectedToDate,
            REPORT_DT:String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
          };
          switch (report_no) {
            case "01": {
                excel = [
                    {
                    sheet: 1,
                    insertRange: [
                    { range: "A1:S4", data: reportHeader }, //header
                    ],
                    insertRows: [
                        {
                            startRow: 7,
                            proc: "HR_RPX_1211040_TIME_SUMMARY_3",
                            params: p_param,
                            dateColumns: ["JOIN_DT", "DIS_DT", "START_DT", "END_DT"],
                            stringColumns: ["EMP_ID"],
                        },
                    ],
                    },
                ];

                break;
            }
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
    print3: async (that, reportInfo, p_search) => {
        let p_param = [...p_search];
        p_param.push(that.selectedYear2);
        p_param.push(that.selectedOpt2);
        p_param.push(that.selectedFilter2);
        p_param.push(that.selectedFromValue2);
        p_param.push(that.selectedToValue2);
        let excel = [];
        let doc = {};
        let reportType = "excel";
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME + (reportInfo.EXTENSION ? reportInfo.EXTENSION : ".xlsx");
        // let report_extension = reportInfo.EXTENSION;

        let reportHeader = {};
        var today = new Date();
        reportHeader = {
            USER_NAME: that.user.USER_NAME,
            FROM_DT: that.selectedFromDate3,
            TO_DT: that.selectedToDate3,
            REPORT_DT:String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
          };
          switch (report_no) { 
            case "01": {
                    let headerRows=[];
                    let headerRow1 = ["", "", "", "", "", ""];
                    let headerRow2 = ["NO","Department","Group","Emp ID","Full Name","Join Date"];
                    let colHiddens = [];
                    let dsoDayType = {
                      type: 'process',
                      updpro: 'hr_RPT_1211040_GETDAY_TYPE',
                      para: [that.selectedCompany, startDate, endDate]
                    };
                    let reportHeader = {};
                    reportHeader={
                        USER_NAME: that.user.USER_NAME,
                        REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear(),
                        MONTH: that.convertdate(that.selectedMonth2) ,
                    };
                    const e = new Date(startDate);
                    let startDate = moment(String(that.selectedMonth2), "YYYYMMDD")
                    let endDate = moment(startDate).endOf('month');
                    
                    let weeks = [];
                    let i = 0;
                    let week = {};
                    let from1 = null;
                    let to1 = null;
                    let from2 = null;
                    let to2 = null;
                    let from3 = null;
                    let to3 = null;
                    let from4 = null;
                    let to4 = null;
                    let from5 = null;
                    let to5 = null;
                    let from6 = null;
                    let to6 = null;
                    let p_param =[... p_search];
                    for (let _m = startDate; _m.isBefore(endDate); _m.add(1, 'days')) {
                        let _day = _m.toDate();
                        let a = _day.getDay() 
                        let c = endDate.toDate();
                        let day1 = new Date(c);
                        let day2 = new Date(_day);
                        let date1 = moment(String(day1)).format('YYYYMMDD')
                        let date2 = moment(String(day2)).format('YYYYMMDD')
                        if( a == 0){
                            a= _day.getDay() == 0 ? 7 : _day.getDay()
                        }
                        if(a== 1 || _day.getDate() == 1) {
                            week.from = _day;
                        }

                        if(a == 7 ||  date1 == date2) {
                            week.to = _day;
                            weeks.push({...week});
                            week = {};
                        }                            
                    }

                    
                    from1= moment(String(weeks[0].from)).format('YYYYMMDD');
                    to1=(moment(String(weeks[0].to)).format('YYYYMMDD')) ;
                    from2= moment(String(weeks[1].from)).format('YYYYMMDD');
                    to2=(moment(String(weeks[1].to)).format('YYYYMMDD')) ;
                    from3= moment(String(weeks[2].from)).format('YYYYMMDD');
                    to3=(moment(String(weeks[2].to)).format('YYYYMMDD')) ;
                    from4= moment(String(weeks[3].from)).format('YYYYMMDD');
                    to4=(moment(String(weeks[3].to)).format('YYYYMMDD')) ;
                    if(weeks.length == 5){
                        from5= moment(String(weeks[4].from)).format('YYYYMMDD');
                        to5=(moment(String(weeks[4].to)).format('YYYYMMDD')) ;
                    }
                    if(weeks.length == 6){
                        from5= moment(String(weeks[4].from)).format('YYYYMMDD');
                        to5=(moment(String(weeks[4].to)).format('YYYYMMDD')) ;
                        from6= moment(String(weeks[5].from)).format('YYYYMMDD');
                        to6=(moment(String(weeks[5].to)).format('YYYYMMDD')) ;
                    }
                
                    for (let i = 0; i < weeks.length; i++) {
                        
                        let chuoi = (moment(String(weeks[i].from)).format('DD/MM/YYYY'))+"~"+(moment(String(weeks[i].to)).format('DD/MM/YYYY'))
                        headerRow1.push("week"+" " + (i+1) + " " + chuoi);
                        headerRow1.push("");
                        headerRow1.push("");
                        headerRow1.push("");
                        headerRow1.push("");
                        headerRow1.push("");
                        
                        headerRow2.push(" WT");
                        headerRow2.push("OT");
                        headerRow2.push("NT");
                        headerRow2.push("NT2");
                        headerRow2.push("NT3");
                        headerRow2.push("HT");
                    }
                    for(i = weeks.length; i < 6; i++) {
                        headerRow1 = headerRow1.concat(["","","","","",""]);
                        headerRow2 = headerRow2.concat(["","","","","",""]);
                      colHiddens = colHiddens.concat(  [ 6+(i*6+1), 6+(i*6+2), 6+(i*6+3), 6+(i*6+4), 6+(i*6+5), 6+(i*6+6)   ] );
                    }
                    headerRow1 = headerRow1.concat(["Total","","","","",""]);
                    headerRow2 = headerRow2.concat(["WT","OT","NT","NT2","NT3","HT"]);
                    headerRows.push(headerRow1);
                    headerRows.push(headerRow2);
                    p_param.push(from1);
                    p_param.push(to1);
                    p_param.push(from2);
                    p_param.push(to2);
                    p_param.push(from3);
                    p_param.push(to3);
                    p_param.push(from4);
                    p_param.push(to4);
                    p_param.push(from5);
                    p_param.push(to5);
                    p_param.push(from6);
                    p_param.push(to6);
                    p_param.push(that.selectedOpt2);
                    p_param.push(that.selectedFilter2);
                    p_param.push(that.selectedFromValue2);
                    p_param.push(that.selectedToValue2);
                    excel = [
                      {
                        sheet: 1,
                        insertHeader: [
                            {
                                startRow: 5,
                                column: "AV", // cái này để copy cell+style ra cho nhung cot phia sau
                                merge: "cross",// merge co 3 gia tri: row (merge tren cung 1 dong), column (merge tren cung 1 cot), cross(merge tren duoi theo cot truoc )
                                data: headerRows,
                            },
                        ],
                        insertRange: [
                                { range: "A2:AV4", data: reportHeader },//header
                            ],
                        insertRows: [
                            { startRow: 7, proc: "HR_RPT_1211040_OT_WORKING_SP2", params: [...p_param], dateColumns: ["JOIN_DT"] }
                        ],
                        hideColumns: colHiddens
                      },
                    ];
                    
                break;
            }
            case "03": {
               
                break;
            }
            case "02": {

                break;
            }
            case "20":
                await companyjs.print(that, reportInfo.CODE,p_search);
                return; 
            case "21":
                await companyjs.print(that, reportInfo.CODE,p_search);
                return; 
            case "22":
                await companyjs.print(that, reportInfo.CODE,p_search);
                return; 

        }
        const res = await that.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: { template: report_path, excel: JSON.stringify(excel) },
        });
        if (res && res.size > 0) {
            that._ExcelSaveAs(res, report_name);
        } else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
        }
            return excel;
    },
}
let prepareCommonData = async (that) => {
    companyList = await that._getCompany();
    company = companyList.find(x => x["PK"] === that.selectedCompany );
};
export default _1211040;