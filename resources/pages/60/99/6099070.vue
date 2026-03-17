<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col />
        <v-col cols="2">
            <BaseInput :label="$t('kostl')" v-model="txtKOSTL" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('func_area')" v-model="txtFUNC_AREA" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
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
            txtKOSTL: "",
            txtFUNC_AREA: "",
            txtKTEXT:"",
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
            const _grdProcSel = 'AC_SEL_6099070_01_CC';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtKOSTL, this.txtFUNC_AREA, this.txtKTEXT, '',this.receiveyn];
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
                    dataField: 'KOKRS',
                    caption: this.$t('kokrs'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KOSTL',
                    caption: this.$t('kostl'),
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
                    dataField: 'DATAB',
                    caption: this.$t('datab'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BKZKP',
                    caption: this.$t('bkzkp'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'PKZKP',
                    caption: this.$t('pkzkp'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BUKRS',
                    caption: this.$t('bukrs'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'GSBER',
                    caption: this.$t('gsber'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KOSAR',
                    caption: this.$t('kosar'),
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
                    dataField: 'KHINR',
                    caption: this.$t('khinr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'VERAK_USER',
                    caption: this.$t('verak_user'),				
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'WAERS',
                    caption: this.$t('waers'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KALSM',
                    caption: this.$t('kalsm'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'TXJCD',
                    caption: this.$t('txjcd'),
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
                    dataField: 'WERKS',
                    caption: this.$t('werks'),						
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LOGSYSTEM',
                    caption: this.$t('logsystem'),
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
                    dataField: 'BKZKS',
                    caption: this.$t('bkzks'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BKZER',
                    caption: this.$t('bkzer'),						
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BKZOB',
                    caption: this.$t('bkzob'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'PKZKS',
                    caption: this.$t('pkzks'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'PKZER',
                    caption: this.$t('pkzer'),
                    allowEditing: false,
                    width: 'auto'
                }, 
                {
                    dataField: 'CCKEY',
                    caption: this.$t('cckey'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KOMPL',
                    caption: this.$t('kompl'),								
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'STAKZ',
                    caption: this.$t('stakz'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'OBJNR',
                    caption: this.$t('objnr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'FUNKT',
                    caption: this.$t('funkt'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'AFUNK',
                    caption: this.$t('afunk'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CPI_TEMPL',
                    caption: this.$t('cpi_templ'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CPD_TEMPL',
                    caption: this.$t('cpd_templ'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'FUNC_AREA',
                    caption: this.$t('func_area'),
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
                    const worksheet = workbook.addWorksheet(this.$t('cost_center'))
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
                                headerRow.getCell(1).value = seft.$t('cost_center');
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
                                        seft.$t('cost_center').replace(/\s+/g, "_") +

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
[Form info: 6099070 Cost Center SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
