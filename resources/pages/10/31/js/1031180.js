import moment from "moment";
let _1031180 = {
  print: async (that, reportInfo, params) => {

    let p_param = [...params];
    let excel = [];
    let doc = {};
    let hiddenCols = [];
    let report_no = reportInfo["CODE"];
    let report_path = reportInfo.REPORT_PATH;
    let report_extension = reportInfo.EXTENSION;
    let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
    var today = new Date();
    let reportHeader = {
      USER_NAME: that.user.USER_NAME,
      FROM_DT: moment(that.selectedMonth + "01").format("YYYYMMDD"),
      TO_DT: moment(that.selectedMonth).endOf("month").format("YYYYMMDD"),
      REPORT_DT: String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear(),
      ALE: that.data.ALE_UNUSE,
      MONTH: String(that.selectedMonth).substring(4, 6) + '/' + String(that.selectedMonth).substring(0, 4)

    }; ``
    switch (report_no) {
      case "01": {
        excel = [
          {
            sheet: 'WT',
            insertRange: [
              { range: "A1:M4", data: reportHeader, dateColumns: ["FROM_DT", "TO_DT"] },//header
            ],
            // insertRange2: [
            //     { range: "A1:M9", proc: "hr_rpt_1011339_salaryreports" ,params: p_param, dateColumns: ["JOIN_DT","REPORT_DT","WORK_DAY_IN_MONTH"]},//header
            // ],
            insertRows: [
              {
                startRow: 7
                , proc: "hr_rpt_1031180_working_time"
                , params: p_param
                , dateColumns: ["WORK_DT"]
                , total: [
                  { column: null, isDisplay: true, type: "SUM", text: that.$t('total'), isMerge: true, isGrandTotal: true, merge: { from: 1, to: 4 } },
                  //{ column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 4 }  }, //"Grand total: $[1] record(s) "
                ]
                //, stringColumns: ["STT","WORK_DT","TIME_IN","TIME_OUT","WORK_TIME","OT_TIME","HOL_TYPE","ABS_TYPE","ABSENCE_TIME","BUSINESS_LOC","VISIT_BY","VISIT_FEE","VISIT_PAY"],

              },
            ],
          },
        ];
        break;
      }
      case "02": {
        excel = [
          {
            sheet: 1,

            insertRange2: [
              {
                range: "A1:G47"
                , proc: "hr_rpt_1031180_payslip"
                , params: ["", "", "", that.user.THR_ABEMP_PK, that.selectedMonth, "", "", "", "", "",]
                , dateColumns: ["MONTH_", "JOIN_DT"]
              }]
            //       , stringColumns: [ "FULL_NAME","ACCOUNT","EMP_ID","ORG_NM","ALE_DAY_IN_YEAR","SALARY_LEVEL1","SALARY_LEVEL2","ALLOW_AMT1_L1","ALLOW_AMT1_L2","ALLOWANCE_SITE_K1","ALLOWANCE_SITE_K2","ALLOWANCE_HOUSE_K3","WORKING_DAYS","TOTAL_WKD","ALE_ABS","TOTAL_ALE_ABS","OTHER_ABS","TOTAL_OTHER_ABS",
            //   "OT_05_L1","OT_05_L2","TOTAL_OT_1_5","OST_L1","OST_L2","TOTAL_OST_2_0","OHT_L1","OHT_L2","TOTAL_OHT_3_4","MEAL","TOTAL_PARKING","BUSSINESS_FEE","ADJ_EVA","OTHER_COMPENSATION","INCENTIVE","REMAIN_ALE_DAYS",
            // "SEVERANCE_MONTH","SEVERANCE_AMT","GROSS_AMT","BREAK_CONTRACT_DAYS","BREAK_CONTRACT_AMT","INS_SALARY","INS_PRO_AMT","OTHER_DEDUCT","TOTALWT_HOURS","TOTALWT_AMT","DEDUCT_PIT","INCOME_AMT","INCOME_TAX",
            // "UNION_AMT","OTHER_COMP_NO_PIT","DEDUCT_PIT_NUM","PIT_FINAL","NET_AMT","TOTAL_ALE_UNUSED_PAID","TOTAL_ALE_UNUSED"]//header


          },
        ];
        break;
      }
      case "03": {
        excel = [
          {
            sheet: 1,
            insertRange: [
              { range: "A1:AB3", data: reportHeader, dateColumns: ["MONTH"] },//header
            ],
            insertRows: [
              {
                startRow: 7
                , proc: "hr_rpt_1031180_ale"
                , params: p_param
                , dateColumns: ["JOIN_DT"]
              },
            ],


          },
        ];
        break;
      }
      default: report_path = ""; break;


    }



    that.isProcessing = true;

    if (!report_path) {
      that.showNotification("danger", that.$t("please_select_report"), "", 4000);
      return;
    }

    that.isProcessing = true;

    let res = null;
    if (report_extension === ".xlsx") {
      res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });
    } else {
      res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, doc: JSON.stringify(doc), reporttype: "word" } });
    }

    if (res && res.size > 0) {
      that._ExcelSaveAs(res, report_name);
    } else {
      that.showNotification("danger", that.$t("fail_to_export_report"), "", 4000);
    }

    that.isProcessing = false;

    that.isProcessing = false;
  }
};

export default _1031180;
