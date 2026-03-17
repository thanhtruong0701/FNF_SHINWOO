<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col />
        <v-col cols="2">
            <BaseInput :label="$t('kcolumn_name')" v-model="txtKCOLUMN_NAME" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('code_value')" v-model="txtCODE_VALUE" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('description')" v-model="txtDESCRIPTION" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2" class="pt-4"><span><b style="color:red">{{lblTotal}}</b></span></v-col>
        <v-spacer></v-spacer>
        <v-col cols="3">
            <div class="d-flex">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH')" :disabled="isProcessing" />
                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('EXCEL')" :disabled="isProcessing" />
            </div>
        </v-col>
    </v-row>
    <v-row dense>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-2">
            <DataGridView ref="grdData" @setDataSource="onCountRow" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdHeader" :sel_procedure="grdProcSel" :filter_paras="grdParasSel" />
        </v-col>
    </v-row>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->

<script>
/*===[B][import components address]==================*/ 
import ExcelJS from "exceljs";
/*===[E][import components address]==================*/
export default {
    props: {
        customHeight: {
            type: Number,
            default: 0
        },
        receiveyn: {
            type: String,
            default: "ALL"
        },
    },
    /*===[B][components]===================*/
    components: {},
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            actGrid: "",
            txtKCOLUMN_NAME: "",
            txtCODE_VALUE: "",
            txtDESCRIPTION: "",
            lblTotal: "0",
        }),
    /*===[B][created]======================*/
    async created() {},
    /*===[B][watch]========================*/
    watch: {
        receiveyn(val){
            setTimeout(() => {
                this.onClick("SEARCH")
            }, 100);
        }
    },
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            
            let _initHeight = this.customHeight;
            if (_initHeight == 0) {
                _initHeight = this._calculateHeight(this.formContainerHeight, 0);
            }
            return _initHeight
        },
        grdHeight() {
            return this.initHeight;
        },
        grdProcSel() {
            const _grdProcSel = 'AC_SEL_6099030_01_COMM';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtKCOLUMN_NAME, this.txtCODE_VALUE, this.txtDESCRIPTION, '',this.receiveyn];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                    dataField: 'ORG_CODE',
                    caption: this.$t('org_code'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'COLUMN_NAME',
                    caption: this.$t('column_name'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CODE_VALUE',
                    caption: this.$t('code_value'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'DESCRIPTION_ENGLISH',
                    caption: this.$t('description_english'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'DESCRIPTION_LOCAL',
                    caption: this.$t('description_local'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'RETURN_VALUE',
                    caption: this.$t('return_value'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ENABLED_FALG',
                    caption: this.$t('enabled_falg'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ATTRIBUTE1',
                    caption: this.$t('attribute1'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ATTRIBUTE2',
                    caption: this.$t('attribute2'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ATTRIBUTE3',
                    caption: this.$t('attribute3'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ATTRIBUTE4',
                    caption: this.$t('attribute4'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ATTRIBUTE5',
                    caption: this.$t('attribute5'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'INF_DATE',
                    caption: this.$t('inf_date'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'INF_YN',
                    caption: this.$t('inf_yn'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CREATED_BY',
                    caption: this.$t('created_by'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CREATION_DATE',
                    caption: this.$t('creation_date'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LAST_UPDATED_BY',
                    caption: this.$t('last_updated_by'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LAST_UPDATE_DATE',
                    caption: this.$t('last_update_date'),
                    allowEditing: false,
                    width: 'auto'
                }
            ];
            return _grdHeader;
        }
    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][event click]==============*/
        async onClick(_action, _obj = "") {
            this.actClick = _action;
            switch (_action) {
                case 'SEARCH':
                    this.$refs.grdData.loadData();
                    break;
                case 'EXCEL':
                    let seft = this; 
                    const workbook = new ExcelJS.Workbook();
                    const worksheet = workbook.addWorksheet(this.$t('common_code'))
                    this.$refs.grdData.exportGridToExcel({
                            worksheet: worksheet,
                            startRow: 4,
                            startColumn: 1,
                            showTime: false,
                            completed: function (data) {

                                const headerRow = worksheet.getRow(2);
                                headerRow.height = 30;
                                worksheet.mergeCells(
                                    2,
                                    1,
                                    2,
                                    data.EndColumn
                                ); 
                                headerRow.getCell(1).value = seft.$t('common_code');
                                headerRow.getCell(1).font = {
                                    name: "Times New Roman",
                                    size: 22
                                };
                                headerRow.getCell(1).alignment = {
                                    horizontal: "center"
                                };
                                workbook.xlsx.writeBuffer().then(function (buffer) {
                                    saveAs(new Blob([buffer], {
                                            type: "application/octet-stream",
                                        }),
                                        seft.$t('common_code').replace(/\s+/g, "_") +

                                        ".xlsx"
                                    );
                                });

                            },

                        }

                    );
                    break;
            }
        },
        onCountRow() {
            this.lblTotal = this.$t('total') + ' ' + this._formatNumber(this.$refs.grdData.getDataSource().length) + ' ' + this.$t('rows');
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6099070 Cost Center SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
