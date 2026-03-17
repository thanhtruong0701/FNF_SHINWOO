<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense> 
        <v-col cols="2">
            <BaseInput :label="$t('lifnr')" v-model="txtLIFNR" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('ktokk')" v-model="txtKTOKK" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('name1')" v-model="txtNAME1" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('stcd3')" v-model="txtSTCD3" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2" class="pt-4"><span><b style="color:red">{{lblTotal}}</b></span></v-col>
        <v-spacer></v-spacer>
        <v-col cols="2">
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
            txtKTOKK: "",
            txtNAME1: "",
            txtSTCD3: "",
            txtLIFNR: "",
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
            const _grdProcSel = 'AC_SEL_6099020_01_SL';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtKTOKK, this.txtNAME1, this.txtSTCD3, this.txtLIFNR,this.receiveyn];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                    dataField: 'KTOKK',
                    caption: this.$t('ktokk'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LAND1',
                    caption: this.$t('land1'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LIFNR',
                    caption: this.$t('lifnr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'NAME1',
                    caption: this.$t('name1'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'NAME2',
                    caption: this.$t('name2'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ORT01',
                    caption: this.$t('ort01'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'STCD3',
                    caption: this.$t('stcd3'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'STRAS',
                    caption: this.$t('stras'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'TELF1',
                    caption: this.$t('telf1'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'TELFX',
                    caption: this.$t('telfx'),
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
                    const worksheet = workbook.addWorksheet(this.$t('supplier'))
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
                                headerRow.getCell(1).value = seft.$t('supplier');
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
                                        seft.$t('supplier').replace(/\s+/g, "_") +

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
