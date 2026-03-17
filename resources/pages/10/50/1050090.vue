<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('kpi_setting')">
                <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,90)" >
                    <GwFlexBox colspan="4"  justify="start" class="px-2" >
                        <GwFlexBox justify="start" :noWrap="true" class="py-1">
                            <BaseSelect colspan="6" :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_from_eva_period')" :lstData="lstEvaPeriodCopy" v-model="selectedPeriodCopy" class="px-1"> </BaseSelect>
                            <BaseSelect colspan="6" :outlined="true" item-value="PK" item-text="NAME" :label="$t('current_eva_period')" :lstData="lstEvaPeriod" v-model="selectedPeriod" class="px-1" mandatory> </BaseSelect>
                            
                            
                            <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onCopyConfirm" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd"/>
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
                        </GwFlexBox>
                        
                        <BaseGridView :headertype="1" ref='idGrid' 
                            :height="gridHeight" :header="header" 
                            :editable="true" :id="'idGrid'" :label-right="$t('double_click_to_show_detail')"
                            @row-updated="cellChanged" @cellDblClick="cellDblClick" :selectionmode="'singlerow'"
                        ></BaseGridView>

                    </GwFlexBox>

                    <GwFlexBox colspan="8"  justify="start" class="px-2">
                        <GwFlexBox justify="end" row class="py-1">
                            <span colspan="12" style="font-weight: bold; color:red" class="text-decoration-underline text-h5 ml-2">{{$t('number_of_emp_by_grade')}} </span>
                            <v-spacer></v-spacer>
                            <BaseInput colspan="2" :outlined="true"  :label="$t('num_of_row')" v-model="addNum" class="px-1" number style="width: 140px">
                                <template v-slot:append>
                                    <div class="d-flex">
                                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd2" class="ml-2"/>
                                    </div>
                                </template>
                            </BaseInput>
                            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave2)"/>
                            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete2)"/>
                        </GwFlexBox>

                        <BaseGridView :headertype="1" ref='idGrid2' 
                            :height="gridHeight" :header="header2" 
                            :editable="true" :id="'idGrid2'" 
                        ></BaseGridView>
                    </GwFlexBox>

                </GwGridLayout>
            </BaseTab>

            <!-- <BaseTab :name="$t('kpi_history')">
                <GwGridLayout dense colsPerRow="4"  >

                </GwGridLayout>
            </BaseTab> -->
        </BaseTabs>
    </v-container>  
</template>


<script>
export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        
    },


    data: () => ({
        companyList:[],
        header:[],
        header2:[],
        lstEvaPeriod:[],

        gridHeight: 0,
        selectedCompany:null,
        selectedPeriod: null,
        selectedPeriodCopy:null,
        selectedKPI: null,
        addNum: 1,

        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_eva_period',
        },

        dsoKPI: {
            type: 'grid',
            selpro: 'hr_sel_1050090_eva_kpi',
            updpro: "hr_upd_1050090_eva_kpi",
            elname: ['_rowstatus', 'PK', 'THR_EVA_MASTER_PK', 'SEQ', 'GRADE', 'TYPE', 'DEFAULT_YN', 'REMARK'],
            requirecol:["GRADE", 'TYPE'],
        },

        dsoKPIDetail: {
            type: 'grid',
            selpro: 'hr_sel_1050090_eva_to',
            updpro: "hr_upd_1050090_eva_to",
            elname: ['_rowstatus', 'PK', 'THR_EVA_KPI_PK', 'THR_EVA_MASTER_PK', 'NUM_OF_EMP', 'OPTION', 'S', 'A', 'B', 'C', 'D', 'SEQ', 'REMARK'],
        },

        dsoCopy: {
            type: "process",
            updpro: 'hr_pro_1050090_kpi_copy',
        }
    }),
    watch: {
        selectedPeriod:function(value) {
            if(value) {
                setTimeout(() => {
                    this.getEvaPeriodKPI();
                    this.$refs.idGrid2.Clear();
                }, 1000);
            }
        },
    },

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight / 3 * 2
        },
        lstEvaPeriodCopy() {
            if( this.lstEvaPeriod && this.lstEvaPeriod.length > 0) {
                let datas = this.lstEvaPeriod.filter(q => q.PK != this.selectedPeriod);
                try { this.selectedPeriodCopy = datas[0].PK } catch {}
                return datas;
            }

            return [];
        },
    },

    async created() {
        this.companyList = await this._getCompany();
        this.selectedCompany = this.user.TCO_COMPANY_PK;

        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            let types = [
                { CODE: '01', NAME: this.$t("rate")} 
                , { CODE: '02', NAME: this.$t("head_count")} 
            ]
            this.header = [
                { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:50, fixed: true},
                { title: ("grade" )     , field:"GRADE"        , editable: true  , type: "", width:100, fixed: true},
                { title: ("type" )         , field:"TYPE"            , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: types }},
                { title: ("default_yn")       , field:"DEFAULT_YN"         , editable: true  , type: "boolean", width:100},
                { title: ("remark")       , field:"REMARK"         , editable: true  , type: "", width:200},

                { title: (".")          , field:"PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
            ];

            this.header2 = [
                { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:50, fixed: true},
                { title: ("option" )     , field:"OPTION"        , editable: true  , type: "", width:100, fixed: true, visible: false},
                { title: ("num_of_emp")       , field:"NUM_OF_EMP"         , editable: true  , type: "number", width:100},
                { title: ("s")       , field:"S"         , editable: true  , type: "number", width:100},
                { title: ("a")       , field:"A"         , editable: true  , type: "number", width:100},
                { title: ("b")       , field:"B"         , editable: true  , type: "number", width:100},
                { title: ("c")       , field:"C"         , editable: true  , type: "number", width:100},
                { title: ("d")       , field:"D"         , editable: true  , type: "number", width:100},
                { title: ("remark")       , field:"REMARK"         , editable: true  , type: "", width:200},
                
                { title: (".")          , field:"PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_KPI_PK"         , editable: false  , type: "", visible: false},
                { title: (".")          , field:"THR_EVA_MASTER_PK"         , editable: false  , type: "", visible: false},
            ];

            this.getEvaPeriod();
        },

        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.selectedCompany]
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = [...result];
            }
        },

        async cellChanged(args, rowData) {
            let data = { ...rowData };
            let col = args.datafield;
            let row = args.rowindex;
            if(col == "DEFAULT_YN" &&(data.DEFAULT_YN == 'Y' || data.DEFAULT_YN == true) ) {
                let datas = this.$refs.idGrid.getData();
                for(let i = 0; i< datas.length; i++) {
                    if(i != row) {
                        this.$refs.idGrid.onSet("DEFAULT_YN", 'N', true, i);
                    }
                }
            }
        },

        cellDblClick(data) {
            this.selectedKPI = data.data;
            this.getEvaPeriodKPIDetail();
        },

        
        getParameter() {
            let pa = [
                this.selectedPeriod
            ];
            return pa;
        },
        getParameterDetail() {
            let pa = [
                this.selectedKPI.PK
            ];
            return pa;
        },

        async getEvaPeriodKPI(){
            this.dsoKPI.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dsoKPI);
        },

        async onCopyConfirm() {
            let copyFrom = this.lstEvaPeriodCopy.find(q => q.PK == this.selectedPeriodCopy);
            let copyTo = this.lstEvaPeriod.find(q => q.PK == this.selectedPeriod);
            let msg = `${ this.$t('copy_kpi') }:\n ${copyFrom.NAME}=>${copyTo.NAME}.\n${this.$t('all_kpi_and_detail_of_eva_period_will_be_deleted_do_you_want_to_continue')}  `;

            await this.onProcessConfirm( "COPY", this.onCopy, msg );
        },

        async onCopy(){
            if(this.selectedPeriodCopy == this.selectedPeriod) {
                this.showNotification("warning", this.$t("cannot_copy_to_the_same_period"), '');
                return;
            }

            this.dsoCopy.para = [this.selectedPeriodCopy, this.selectedPeriod];
            const result = await this._dsoCall(this.dsoCopy, 'process', true);
            if(result) {
              this.getEvaPeriodKPI();
              this.$refs.idGrid2.Clear();
            } 

        },

        async onSave() {
            this.$refs.idGrid.onSetAll("THR_EVA_MASTER_PK", this.selectedPeriod, false);
            this.dsoKPI.para = this.getParameter();
            this.$refs.idGrid.onSave(this.dsoKPI);
        },

        async onAdd(){
            let datas = this.$refs.idGrid.getData();
            this.$refs.idGrid.onAdd( { SEQ: datas.length + 1 },true);
        },

        async onDelete(){
            this.dsoKPI.para = this.getParameter();
            this.$refs.idGrid.onDelete(this.dsoKPI);
        },


        async getEvaPeriodKPIDetail(){
            this.dsoKPIDetail.para = this.getParameterDetail();
            this.$refs.idGrid2.onSearch(this.dsoKPIDetail);
        },

        async onAdd2(){
            if(this.selectedKPI == null) {
                this.showNotification("warning", this.$t("please_select_kpi") , '');
                return;
            }

            if(this.selectedKPI.PK <=0 ) {
                this.showNotification("warning", this.$t("please_save_kpi_first") , '');
                return;
            }

            let datas = this.$refs.idGrid2.getData();
            if(this.selectedKPI.TYPE == "01" && datas.length == 1) { //rate
                this.showNotification("warning", this.$t("kpi_type_rate_cannot_be_add_more") , '');
                return;
            }

            let _datas = [];

            let idx = 0;
            while(idx < this.addNum) {
                _datas.push({
                    SEQ: datas.length + 1 + idx++
                    , NUM_OF_EMP: null
                    , S: null, A: null, B: null, C: null, D: null
                });
            }

            this.$refs.idGrid2.onAdds(_datas, true);
        },

        async onSave2() {
            if(!this.isValid()) return;

            this.$refs.idGrid2.onSetAll("THR_EVA_KPI_PK", this.selectedKPI.PK, false);
            this.$refs.idGrid2.onSetAll("THR_EVA_MASTER_PK", this.selectedKPI.THR_EVA_MASTER_PK, false);

            this.dsoKPIDetail.para = this.getParameterDetail();
            this.$refs.idGrid2.onSave(this.dsoKPIDetail);
        },

        isValid() {
            let company = this.companyList.find(q => q.PK = this.selectedCompany);
            if(company["PARTNER_ID"] == "ABC") {
                return this.isValidShinhan();
            }

            let datas = this.$refs.idGrid2.getData();

            for(let data of datas) {
                if(this.selectedKPI.TYPE =="01") {//rate
                    if(    Number(data.S) + Number(data.A) + Number(data.B) + Number(data.C) + Number(data.D) != 100   ) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('total_rate_is_not_equal_100')}` , '');
                        return false;
                    }
                } else if(this.selectedKPI.TYPE =="02") { // theo so luong nv
                    if(Number(data.NUM_OF_EMP) <= 0) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('num_of_emp_must_be_larger_then_0')}` , '');
                        return false;
                    }

                    if(    Number(data.S) + Number(data.A) + Number(data.B) + Number(data.C) + Number(data.D) != Number(data.NUM_OF_EMP)   ) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('total_rate_is_not_equal_num_of_emp')}` , '');
                        return false;
                    }
                }
            }

            return true;
        },

        isValidShinhan(){
            let datas = this.$refs.idGrid2.getData();
            //vng-207 shinhan share so luong giua c va d, vd: (s + a + b + c) = 100% or (s + a + b + d) = 100% (c == d)
            for(let data of datas) {
                if(this.selectedKPI.TYPE =="01") {//rate
                    if( Number(data.C) != Number(data.D) ) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('c_and_d_not_same_value')}` , '');
                        return false;
                    }

                    if(    
                        Number(data.S) + Number(data.A) + Number(data.B) + Number(data.C) != 100   //||   Number(data.S) + Number(data.A) + Number(data.B) + Number(data.D) != 100   
                    ) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('total_rate_is_not_equal_100')}` , '');
                        return false;
                    }
                } else if(this.selectedKPI.TYPE =="02") { // theo so luong nv
                    if( Number(data.C) != Number(data.D) ) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('c_and_d_not_same_value')}` , '');
                        return false;
                    }
                    
                    if(Number(data.NUM_OF_EMP) <= 0) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('num_of_emp_must_be_larger_then_0')}` , '');
                        return false;
                    }

                    if(    
                        Number(data.S) + Number(data.A) + Number(data.B) + Number(data.C) != Number(data.NUM_OF_EMP)  // || Number(data.S) + Number(data.A) + Number(data.B) + Number(data.D) != Number(data.NUM_OF_EMP)  
                    ) {
                        this.showNotification("warning", `${this.$t('seq')} ${data.SEQ}: ${this.$t('total_rate_is_not_equal_num_of_emp')}` , '');
                        return false;
                    }
                }
            }

            return true;
        },

        async onDelete2(){
            this.dsoKPIDetail.para = this.getParameterDetail();
            this.$refs.idGrid2.onDelete(this.dsoKPIDetail);
        },

        async onPrint(){},
    },
}
</script>