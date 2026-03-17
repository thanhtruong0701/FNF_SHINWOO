<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row dense class="pa-3">
        <v-col cols="2">
            <BaseInput :label="$t('BELNR')" v-model="txtBELNR" @keyPressEnter="onClick('SEARCHM')" />
        </v-col>
        <v-col cols="2">
            <BaseInput :label="$t('BLART')" v-model="txtBLART" @keyPressEnter="onClick('SEARCHM')" />
        </v-col>
        <v-col cols="2">
            <BaseDatePicker :label="$t('GJAHR')" v-model="dtGJAHR" @keyPressEnter="onClick('SEARCHM')" year default />
        </v-col>
        <v-col cols="2">
            <BaseDatePicker :label="$t('BUDAT')" v-model="dtBUDAT" @keyPressEnter="onClick('SEARCHM')" default />
        </v-col>
        <!-- <v-col cols="2" class="pt-4"><span><b style="color:red">{{lblTotal}}</b></span></v-col> -->
        <v-spacer></v-spacer>
        <v-col cols="2">
            <div class="d-flex">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCHM')" :disabled="isProcessing" />
                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onClick('EXCEL')" :disabled="isProcessing" />
            </div>
        </v-col>
    </v-row>
    <v-row dense class="d-flex flex-no-wrap justify-space align-center">
        <v-col cols="3" />
        <v-col cols="2" class="pa-2">
            <v-card :color="'#54BAB9'" dark height="60px" width="200px" @click="onClick('')">
                <v-card-title class="text-h8 justify-left align-left pa-1 pt-1" v-text="l_year"></v-card-title>
                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.TTYEAR"></v-card-subtitle>
            </v-card>
        </v-col>
        <v-col cols="2" class="pa-2">
            <v-card :color="'#54BAB9'" dark height="60px" width="200px" @click="onClick('')">
                <v-card-title class="text-h8 justify-left align-left pa-1 pt-1" v-text="l_month"></v-card-title>
                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.TTMONTH"></v-card-subtitle>
            </v-card>
        </v-col>
        <v-col cols="2" class="pa-2">
            <v-card :color="'#54BAB9'" dark height="60px" width="200px" @click="onClick('')">
                <v-card-title class="text-h8 justify-left align-left pa-1 pt-1" v-text="l_date"></v-card-title>
                <v-card-subtitle class="font-italic d-flex flex-column align-center justify-center pt-3" v-text="$t('total')+': '+arrTopBar.TTDATE"></v-card-subtitle>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="4" class="pa-2">
            <DataGridView ref="grdMData" @cellClick="ongrdMDataCLick" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdMHeader" :sel_procedure="grdMProcSel" :filter_paras="grdMParasSel" />
        </v-col>
        <v-col cols="8" class="pa-2">
            <DataGridView ref="grdDData" :editable="false" :filterRow="true" :max_height="grdHeight" :header="grdDHeader" :sel_procedure="grdDProcSel" :filter_paras="grdDParasSel" />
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
/*===[E][import components address]==================*/
export default {
    props: {
        customHeight: {
            type: Number,
            default: 0
        },
        proDate:{
            type: String,
            default: ""
        }
    },
    /*===[B][components]===================*/
    components: {},
    /*===[B][data]=========================*/
    data: () =>
        ({
            actClick: "",
            actGrid: "",
            txtBELNR: "",
            txtBLART: "",
            dtBUDAT: "",
            dtGJAHR: "",
            lblTotal: "0",
            arrTopBar: {},
            arrSearch: {},
            l_year: "",
            l_month: "",
            l_date: "",
        }),
    /*===[B][created]======================*/
    async created() {
        this.onGeneralStatus();

        this.arrSearch = {
            GJAHR: "",
            MANDT: "",
            BUKRS: "",
            BELNR: ""
        };
    },
    /*===[B][watch]========================*/
    watch: {
        dtBUDAT(val) {
            if (val) {
                this.OnCNT();
            }
        },
        proDate(val){
            if(val.length >= 8){
                this.dtBUDAT = val;
                this.onGeneralStatus();
            }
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
                _initHeight = this._calculateHeight(this.formContainerHeight, 75);
            }
            return _initHeight;
        },
        grdHeight() {
            return this.initHeight;
        },
        grdMProcSel() {
            const _grdMProcSel = 'AC_SEL_6099080_01_M';
            return _grdMProcSel;
        },
        grdMParasSel() {
            const _grdMParasSel = [this.txtBELNR, this.txtBLART, this.dtGJAHR, this.dtBUDAT];
            return _grdMParasSel;
        },
        grdMHeader() {
            let _grdMHeader = [{
                    dataField: 'BELNR',
                    caption: this.$t('belnr'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BLART',
                    caption: this.$t('blart'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BUDAT',
                    caption: this.$t('budat'),
                    allowEditing: false,
                    width: 'auto'
                },
                {
                    dataField: 'BKTXT',
                    caption: this.$t('bktxt'),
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
                    dataField: 'MANDT',
                    caption: this.$t('mandt'),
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
                    dataField: 'GJAHR',
                    caption: this.$t('gjahr'),
                    allowEditing: false,
                    width: 'auto'
                }
            ];
            return _grdMHeader;
        },
        grdDProcSel() {
            const _grdDProcSel = 'AC_SEL_6099080_01_D';
            return _grdDProcSel;
        },
        grdDParasSel() {
            const _grdDParasSel = [this.arrSearch.GJAHR, this.arrSearch.MANDT, this.arrSearch.BUKRS, this.arrSearch.BELNR];
            return _grdDParasSel;
        },
        grdDHeader() {
            let _grdDHeader = [{
                dataField: 'BELNR',
                caption: this.$t('belnr'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'BUZEI',
                caption: this.$t('buzei'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'VALUT',
                caption: this.$t('valut'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'HKONT',
                caption: this.$t('hkont'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'GKONT',
                caption: this.$t('gkont'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'GKART',
                caption: this.$t('gkart'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'GHKON',
                caption: this.$t('ghkon'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'BSCHL',
                caption: this.$t('bschl'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'KOART',
                caption: this.$t('koart'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'SHKZG',
                caption: this.$t('shkzg'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'DMBTR',
                caption: this.$t('dmbtr'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'WRBTR',
                caption: this.$t('wrbtr'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'PSWBT',
                caption: this.$t('pswbt'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'PSWSL',
                caption: this.$t('pswsl'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'KTOSL',
                caption: this.$t('ktosl'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'ZUONR',
                caption: this.$t('zuonr'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'VORGN',
                caption: this.$t('vorgn'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'MATNR',
                caption: this.$t('matnr'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'WERKS',
                caption: this.$t('werks'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'MENGE',
                caption: this.$t('menge'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'MEINS',
                caption: this.$t('meins'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'ERFMG',
                caption: this.$t('erfmg'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'ERFME',
                caption: this.$t('erfme'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'BWKEY',
                caption: this.$t('bwkey'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'PRCTR',
                caption: this.$t('prctr'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'PPRCT',
                caption: this.$t('pprct'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'AWTYP',
                caption: this.$t('awtyp'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'AWKEY',
                caption: this.$t('awkey'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'H_BUDAT',
                caption: this.$t('h_budat'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'H_BLDAT',
                caption: this.$t('h_bldat'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'H_WAERS',
                caption: this.$t('h_waers'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'H_BLART',
                caption: this.$t('h_blart'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'H_HWAER',
                caption: this.$t('h_hwaer'),
                allowEditing: false,
                width: 'auto'
            }, {
                dataField: 'ZZ_CNAME',
                caption: this.$t('zz_cname'),
                allowEditing: false,
                width: 'auto'
            }];
            return _grdDHeader;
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
                case 'SEARCHM':
                    this.$refs.grdMData.loadData();
                    this.OnCNT();
                    break;
                case 'SEARCHD':
                    this.$refs.grdDData.loadData();
                    break;
                case 'EXCEL':
                    alert('not yet make excel!');
                    break;
            }
        },
        async OnCNT() {
            this.onGeneralStatus()
            let _sp = "AC_SEL_6099080_01_CNT";
            let _param = [this.txtBELNR, this.txtBLART, this.dtGJAHR, this.dtBUDAT];
            const dso = {
                type: 'control',
                selpro: _sp,
                para: _param
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.arrTopBar = result;
            }
        },
        ongrdMDataCLick(row) {
            if (row.data.BELNR && row.data.BELNR != undefined) {
                this.arrSearch = {
                    GJAHR: row.data.GJAHR,
                    MANDT: row.data.MANDT,
                    BUKRS: row.data.BUKRS,
                    BELNR: row.data.BELNR
                }
                this.onClick("SEARCHD")
            }
        },
        onGeneralStatus() {
            this.arrTopBar = {
                TTYEAR: '0',
                TTMONTH: '0',
                TTDATE: '0'
            };
            this.dtGJAHR = this._dateStringFromFormat(this.dtBUDAT, 'YYYY');
            this.l_year = this.$t('year') + '(' + this._dateStringFromFormat(this.dtBUDAT, 'YYYY') + ')';
            // console.log('[vng-154/dvg] > file: 6099080.vue > line 409 > onGeneralStatus > this.l_year', this.l_year);
            this.l_month = this.$t('month') + '(' + this._dateStringFromFormat(this.dtBUDAT, 'YYYY/MM') + ')';
            // console.log('[vng-154/dvg] > file: 6099080.vue > line 411 > onGeneralStatus > this.l_month', this.l_month);
            this.l_date = this.$t('date') + '(' + this._dateStringFromFormat(this.dtBUDAT, 'YYYY/MM/DD') + ')';
            // console.log('[vng-154/dvg] > file: 6099080.vue > line 413 > onGeneralStatus > this.l_date', this.l_date);
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6099060 Cost Center SAP]
[create][vng-154/dvg 2022.08.09 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
