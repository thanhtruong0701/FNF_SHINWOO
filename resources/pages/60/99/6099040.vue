<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense>
        <v-col cols="2" class="pl-3">
            <BaseInput :label="$t('itemgroup_cd')" v-model="txtITEMGROUP_CD" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('itemgroup_name')" v-model="txtITEMGROUP_NAME" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('item_code')" v-model="txtITEM_CODE" @keyPressEnter="onClick('SEARCH')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('item_name')" v-model="txtITEM_NAME" @keyPressEnter="onClick('SEARCH')" />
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
            txtITEMGROUP_CD: "",
            txtITEMGROUP_NAME: "",
            txtITEM_CODE: "",
            txtITEM_NAME: "",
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
            const _grdProcSel = 'AC_SEL_6099040_01_ITEM';
            return _grdProcSel;
        },
        grdParasSel() {
            const _grdParasSel = [this.txtITEMGROUP_CD, this.txtITEMGROUP_NAME, this.txtITEM_CODE, this.txtITEM_NAME,this.receiveyn];
            return _grdParasSel;
        },
        grdHeader() {
            let _grdHeader = [{
                    dataField: 'COMPANY_CD',
                    caption: this.$t('COMPANY_CD'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ITEMGROUP_CD',
                    caption: this.$t('ITEMGROUP_CD'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ITEMGROUP_NAME',
                    caption: this.$t('ITEMGROUP_NAME'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ST_ITEM_CODE',
                    caption: this.$t('ST_ITEM_CODE'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ST_ITEM_NAME',
                    caption: this.$t('ST_ITEM_NAME'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('ITEM_CODE'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('ITEM_NAME'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'UOM',
                    caption: this.$t('UOM'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'REF_UOM',
                    caption: this.$t('REF_UOM'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'REF_UOM_2',
                    caption: this.$t('REF_UOM_2'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC01_ID',
                    caption: this.$t('SPEC01_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC02_ID',
                    caption: this.$t('SPEC02_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC03_ID',
                    caption: this.$t('SPEC03_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC04_ID',
                    caption: this.$t('SPEC04_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC05_ID',
                    caption: this.$t('SPEC05_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC06_ID',
                    caption: this.$t('SPEC06_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC07_ID',
                    caption: this.$t('SPEC07_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC08_ID',
                    caption: this.$t('SPEC08_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC09_ID',
                    caption: this.$t('SPEC09_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'SPEC10_ID',
                    caption: this.$t('SPEC10_ID'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'INF_DATE',
                    caption: this.$t('INF_DATE'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'INF_YN',
                    caption: this.$t('INF_YN'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CREATED_BY',
                    caption: this.$t('CREATED_BY'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'CREATION_DATE',
                    caption: this.$t('CREATION_DATE'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LAST_UPDATED_BY',
                    caption: this.$t('LAST_UPDATED_BY'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'LAST_UPDATE_DATE',
                    caption: this.$t('LAST_UPDATE_DATE'),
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
                    const worksheet = workbook.addWorksheet(this.$t('item_code'))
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
                                headerRow.getCell(1).value = seft.$t('item_code');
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
                                        seft.$t('item_code').replace(/\s+/g, "_") +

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
