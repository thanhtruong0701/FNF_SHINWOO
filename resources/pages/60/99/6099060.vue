<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col />
        <v-col cols="3">
            <BaseInput :label="$t('usnam')" v-model="txtPRCTR" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="3">
            <BaseInput :label="$t('ktext')" v-model="txtKTEXT" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col  cols="2" class="pt-4"><span><b style="color:red">{{lblTotal}}</b></span></v-col>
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
            txtPRCTR: "",
            txtKTEXT: "",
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
            const _grdProcSel = 'AC_SEL_6099060_01_PF';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtPRCTR, this.txtKTEXT, '', '',this.receiveyn];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                    dataField: 'MANDT',
                    caption: this.$t('mandt'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'PRCTR',
                    caption: this.$t('prctr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'DATBI',
                    caption: this.$t('datbi'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KOKRS',
                    caption: this.$t('kokrs'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'DATAB',
                    caption: this.$t('datab'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ERSDA',
                    caption: this.$t('ersda'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'USNAM',
                    caption: this.$t('usnam'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'MERKMAL',
                    caption: this.$t('merkmal'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ABTEI',
                    caption: this.$t('abtei'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'VERAK',
                    caption: this.$t('verak'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPRAS',
                    caption: this.$t('spras'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KHINR',
                    caption: this.$t('KHINR'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SEGMENT',
                    caption: this.$t('segment'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'EEW_CEPC_PS_DUMMY',
                    caption: this.$t('eew_cepc_ps_dummy'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KTEXT',
                    caption: this.$t('ktext'),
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
                    const worksheet = workbook.addWorksheet(this.$t('profit_center'))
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
                                headerRow.getCell(1).value = seft.$t('profit_center');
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
                                        seft.$t('profit_center').replace(/\s+/g, "_") +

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
            this.lblTotal = this.$t('total') +' '+this._formatNumber(this.$refs.grdData.getDataSource().length)+' '+this.$t('rows'); 
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6099060 Profit Center SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
