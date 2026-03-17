let _1010070 = {
    print: async (that, reportInfo, selecteds)  => {
        console.log(selecteds)
        let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = [selectedEmps];
        let excel = [];
        let doc = {};

        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;

        switch(report_no) {
            case '01':{
                doc = {
                    KEY: "THR_EMP_PK",
                    proc: "hr_rpt_1010070_emp_record",
                    params: p_param,
                    details: {
                        EXP: { proc: "hr_rpt_1010070_emp_record_exp", params:p_param, },
                        FAMILY: { proc: "hr_rpt_1010070_emp_record_family", params:p_param, },
                    }
                };
                break;
            }
        }

        if(!report_path) {
            that.showNotification(  "danger",  that.$t("please_select_report"),  "", 4000  );
            return;
        }
        that.isProcessing = true;

        let res = null;
        if(report_extension === "xlsx" ){
            res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        } else if(report_extension === "docx" ){ 
            res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(doc), reporttype:"word"  } }  );
            that._DocSaveAs(res, report_name); 
            that.isProcessing = false;
            return;
        }
        
        if(res && res.size > 0){
            that._ExcelSaveAs(res, report_name); 
        } else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
        }

        that.isProcessing = false;
    }
};

export default _1010070;
