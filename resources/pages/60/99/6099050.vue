<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col />
        <v-col cols="3">
            <BaseInput :label="$t('saknr')" v-model="txtSAKNR" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="3">
            <BaseInput :label="$t('txt20')" v-model="txtTXT20" @keyPressEnter="onClick('SEARCH')" />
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
            txtSAKNR: "",
            txtTXT20: "",
            lblTotal: "0",
        }),
    /*===[B][created]======================*/
    async created() {},
    /*===[B][watch]========================*/
    watch: {
        receiveyn(val) {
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
            const _grdProcSel = 'AC_SEL_6099050_01_AC';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtSAKNR, this.txtTXT20, '', '', this.receiveyn];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                    dataField: 'SAKNR',
                    caption: this.$t('saknr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XBILK',
                    caption: this.$t('xbilk'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'GVTYP',
                    caption: this.$t('gvtyp'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KTOKS',
                    caption: this.$t('ktoks'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'MUSTR',
                    caption: this.$t('mustr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'VBUND',
                    caption: this.$t('vbund'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XLOEV',
                    caption: this.$t('xloev'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XSPEA',
                    caption: this.$t('xspea'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XSPEP',
                    caption: this.$t('xspep'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'MCOD1',
                    caption: this.$t('mcod1'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'FUNC_AREA',
                    caption: this.$t('func_areA'),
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
                    dataField: 'FSTAG',
                    caption: this.$t('fstag'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'HBKID',
                    caption: this.$t('hbkid'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'HKTID',
                    caption: this.$t('hktid'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'KDFSL',
                    caption: this.$t('kdfsl'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'MITKZ',
                    caption: this.$t('mitkz'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'MWSKZ',
                    caption: this.$t('mwskz'),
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
                    dataField: 'XGKON',
                    caption: this.$t('xgkon'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XKRES',
                    caption: this.$t('xkres'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XLOEB',
                    caption: this.$t('xloeb'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XNKON',
                    caption: this.$t('xnkon'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XOPVW',
                    caption: this.$t('xopvw'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XSPEB',
                    caption: this.$t('xspeb'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ALTKT',
                    caption: this.$t('altkt'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'XMITK',
                    caption: this.$t('xmitk'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'TXT20',
                    caption: this.$t('txt20'),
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
                    const worksheet = workbook.addWorksheet(this.$t('standard_code'))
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
                                headerRow.getCell(1).value = seft.$t('standard_code');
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
                                        seft.$t('standard_code').replace(/\s+/g, "_") +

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
[Form info: 6099050 Account Code SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
