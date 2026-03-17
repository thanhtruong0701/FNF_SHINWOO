<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dence class="pa-1 pr-2">
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('grdDataHis')" :disabled="isProcessing" />
                        <BaseButton icon_type="process" :btn_text="$t('execute')" @onclick="onClick('executeProcess')" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense class="pa-1">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="selCompany" :lstData="cboCompany" item-text="WB_COMPANY_NAME" item-value="WB_PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker start :label="$t('from')" v-model="dtFrom" />
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker default :label="$t('to')" v-model="dtTo" />
                    </v-col>
                    <v-col cols="1">
                        {{txtTotalRow}} &nbsp; {{$t('row')}}
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense class="pa-1">
        <v-col cols="12">
            <DataGridView ref="grdData" :max_height="grdInitHeight" select_mode="Single" :header="grdInitHeader" :sel_procedure="grdProcSel" :filter_paras="grdFilterParas" @setDataSource="onAfterLoad()" />
        </v-col>
    </v-row>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: {},
    /*===[B][data]=========================*/
    data: () =>
        ({
            gwLoading: false,
            actClick: "",
            dtFrom: "",
            dtTo: "",
            selCompany: "",
            cboCompany: [],
            selStatus: "",
            txtTotalRow: '0'
        }),
    /*===[B][created]======================*/
    async created() {
        console.clear();
        this.getCompanyList();
    },
    /*===[B][watch]========================*/
    watch: {},
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            return this._calculateHeight(this.formContainerHeight, 65);
        },
        cboStatus() {
            return [{
                CODE: "",
                NAME: ""
            }, {
                CODE: "FAIL",
                NAME: this.$t("fail")
            }, {
                CODE: "SUCCESS",
                NAME: this.$t("success")
            }]
        },
        grdInitHeight() {
            let _grdInitHeight = this.initHeight + 60;
            return _grdInitHeight;
        },
        grdInitHeader() {
            let _grdInitHeader = [{
                dataField: "SEQ",
                caption: this.$t("seq"),
                width: "auto"
            }, {
                dataField: "WB_PK",
                caption: this.$t("wb_company_id"),
                width: "auto"
            }, {
                dataField: "WB_COMPANY_NAME",
                caption: this.$t("wb_company_name"),
                width: "auto",
            }, {
                dataField: "REQUEST_TIME",
                caption: this.$t("req_time"),
                width: "auto",
            }, {
                dataField: "FILE_NM",
                caption: this.$t("sync_file_nm"),
                width: "auto",
            }, {
                dataField: "PROCESS_YN",
                caption: this.$t("sync_file_yn"),
                width: "auto",
            }];
            return _grdInitHeader;
        },
        grdProcSel() {
            let _grdProcSel = "AC_SEL_6097140_01_NC";
            return _grdProcSel;
        },
        grdFilterParas() {
            let _grdFilterParas = [this.selCompany, this.dtFrom, this.dtTo, '', '', '', '', ''];
            return _grdFilterParas;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*[get company] */
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_RPA_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cboCompany = result;
                this.selCompany = result[0].WB_PK;
            } else {
                this.cboCompany = [];
            }
        },
        onAfterLoad() {
            let _txtTotalRow = this.$refs.grdData.getDataSource();
            if (_txtTotalRow) {
                this.txtTotalRow = _txtTotalRow.length
            }
        },
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            try {
                this.gwLoading = true;
                this.actClick = _action;
                switch (_action) {
                    case 'grdDataHis':
                        this.$refs.grdData.loadData();
                        break;
                    case 'executeProcess':
                        const dsoExec = {
                            type: "process",
                            updpro: "AC_PRO_6097140_02",
                            para: [this.selCompany]
                        };
                        const resultExec = await this._dsoCall(dsoExec, "process", false);
                        if (resultExec && resultExec.length > 0) { 
                            this.$refs.grdData.loadData();
                            const d = new Date();
                            const res = await this.$axios.$post("dso/writertdb", {
                                "node": "rpa",
                                "para": {
                                    "id": 1,
                                    "called": d.toString()
                                }
                            })
                        }
                        break;
                    case 'grdDataExcel':
                        // let _fileName = "rpt_6097145_rpa_his";
                        // let _fileExt = _obj;
                        // let _fileFullNm = _fileName + '.' + _fileExt;
                        // let _filePath = "report/60/97/" + _fileName + '.xlsx';
                        // let _fileContent = [{
                        //     sheet: 1,
                        //     insertRows: [{
                        //         startRow: 5,
                        //         proc: this.grdProcDSel,
                        //         params: [...this.grdFilterDParas],
                        //     }]
                        // }];
                        // if (!_filePath) {
                        //     this.showNotification("warning", this.$t("please_select_report"), "", 1000);
                        //     return;
                        // }
                        // const _returnBlobFile = await this.$axios.$get('/dso/makereport', {
                        //     responseType: "blob",
                        //     params: {
                        //         template: _filePath,
                        //         excel: JSON.stringify(_fileContent),
                        //         convert: _fileExt
                        //     }
                        // });
                        // if (_returnBlobFile) {
                        //     this._ExcelSaveAs(_returnBlobFile, _fileFullNm);
                        // }
                        break;
                }
                this.gwLoading = false;
            } catch (e) {
                this.gwLoading = false;
            }
        }
    }
}
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097140 RPA Request]
[create][vng-154/dvg 2023.03.06 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
