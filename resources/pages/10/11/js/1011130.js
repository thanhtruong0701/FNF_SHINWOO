    let _1011130 = {
        print: async (that, reportInfo, p_search, p_tco_company_pk) => {
            let selectedEmp = that.$refs.idGrid.onSelectedData();
            let companyList = await that._getCompany();
            let company = companyList.find(x => x["PK"] == p_tco_company_pk );

            if(selectedEmp && selectedEmp.length <= 0)  {
                that.showNotification("warning", that.$t("warning"), that.$t('please_select_row'));
                return;
            }

            let pk_list = selectedEmp.map( q => q["PK"]).join(',');

            let excel = [];
            let report_no = reportInfo["CODE"];
            let report_path = reportInfo.REPORT_PATH;
            let report_name = reportInfo.NAME+".xlsx";

            if(company["PARTNER_ID"] == "SP") {
                switch(report_no) { 
                    case "10": {
                        excel = [
                            {
                                sheet: 1,
                                insertRange2: [
                                    { range: "A1:AL25", proc: "hr_rpt_1010130_print_card_sp", params: [pk_list], imageColumns: ["EMP_PHOTO", "COMP_PHOTO"], stringColumns: [ "EMP_ID" ]},
                                ],
                            },
                        ];
                        break;
                    }
                }
            } else if(company["PARTNER_ID"] == "DY" || company["PARTNER_ID"] == "DTB") {
                switch(report_no) { 
                    case "10": {
                        excel = [
                            {
                                sheet: 1,
                                insertRange2: [
                                    { range: "A1:AL25", proc: "hr_rpt_1010130_print_card_dy", params: [pk_list], imageColumns: ["EMP_PHOTO", "COMP_PHOTO"], stringColumns: [ "EMP_ID" ]},
                                ],
                            },
                        ];
                        break;
                    }
                    case "11": {
                        excel = [
                            {
                                sheet: 1,
                             
                                insertRange2: [
                                    { range: "A1:AX16", proc: "hr_rpt_1010130_print_card_dy_ho", params: [pk_list], imageColumns: ["EMP_PHOTO", "COMP_PHOTO"], stringColumns: [ "EMP_ID" ]},
                                ],
                            },
                        ];
                        break;
                    }
                }
            }else if(company["PARTNER_ID"] == "GHS") {
                switch(report_no) { 
                    case "10": {
                        excel = [
                            {
                                sheet: 1,
                                insertRange2: [
                                    { range: "A1:R20", proc: "hr_rpt_1010130_print_card_ghs", params: [pk_list], imageColumns: ["IMAGE1", "IMAGE2", "IMAGE3", "COMP_IMAGE"], stringColumns: [ "EMP_ID1", "EMP_ID2", "EMP_ID3"]},
                                ],
                            },
                        ];
                        break;
                    }
                }
            }else if(company["PARTNER_ID"] == "SW") {
                switch(report_no) { 
                    case "10": {
                        excel = [
                            {
                                sheet: 1,
                                insertRange2: [
                                    { range: "A1:AJ16", proc: "HR_RPT_1010130_PRINT_CARD_SW", params: [pk_list], imageColumns: ["LOGO","EMP_PHOTO1", "EMP_PHOTO3"], stringColumns: [ "EMP_ID1", "EMP_ID3"]},
                                ],
                            },
                        ];
                        break;
                    }
                }
            } else {
                switch(report_no) { 
                    case "01": {
                        excel = [
                            {
                                sheet: 1,
                                insertRange2: [
                                    { range: "A1:AC48", proc: "hr_rpt_1010130_print_card", params: [pk_list], imageColumns: ["IMAGE1", "IMAGE2", "IMAGE3", "IMAGE4"], stringColumns: [ "EMP_ID1", "EMP_ID2", "EMP_ID3", "EMP_ID4" ]},
                                ],
                            },
                        ];
                        break;
                    }
                }
            }

            if(!report_path) {
                that.showNotification( "danger", that.$t("please_select_report"), "", 4000 );
                return;
            }

            that.isProcessing = true;

            const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                that._ExcelSaveAs(res, report_name); 
            } else {
                that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
            }
            that.isProcessing = false;
        },
    }
    export default _1011130;