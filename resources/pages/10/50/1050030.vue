<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,85)"  justify="start">
            <!-- row1 -->
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1"> </BaseSelect>
            <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_period')" :lstData="lstEvaPeriod" v-model="selectedEvaPeriod" class="px-1"> </BaseSelect>
            <BaseSelect colspan="2" :outlined="true" item-value="PK" item-text="NAME" :label="$t('eva_group')" :lstData="lstEvaGroup" v-model="selectedEvaGroup" class="px-1"> </BaseSelect>
            <BaseInput colspan="2" :outlined="true"  :label="$t('factor_name')" v-model="searchText" @keyPressEnter="onSearch" class="px-1" ></BaseInput>

            <GwFlexBox colspan="2"  class="py-1" justify="end">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
            </GwFlexBox>

            <!-- row2 -->
            <GwFlexBox colspan="3"  class="py-1" justify="end" :noWrap="true">
                <BaseSelect :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_from_eva_period')" :lstData="lstEvaPeriod" v-model="copyFromEvaPeriod" class="px-1"> </BaseSelect>
                <BaseSelect :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_from_eva_group')" :lstData="lstEvaGroupFrom" v-model="copyFromEvaGroup" class="px-1"> </BaseSelect>
            </GwFlexBox>

            <GwFlexBox colspan="3"  class="py-1" justify="end" :noWrap="true">
                <BaseSelect :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_to_eva_period')" :lstData="lstEvaPeriod" v-model="copyToEvaPeriod" class="px-1"> </BaseSelect>
                <BaseSelect :outlined="true" item-value="PK" item-text="NAME" :label="$t('copy_to_eva_group')" :lstData="lstEvaGroupTo" v-model="copyToEvaGroup" class="px-1"> </BaseSelect>
                <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onCopyConfirm" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>

            <GwFlexBox colspan="2"  class="py-1" justify="space-between" :noWrap="true">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('set_element_type')" :lstData="lstElementType" v-model="setElementType" class="px-1"> </BaseSelect>
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetElement" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>
            
             <GwFlexBox colspan="2"  class="py-1" justify="space-between" :noWrap="true">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('set_factor_type')" :lstData="lstFactorType" v-model="setFactorType" class="px-1"> </BaseSelect>
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSetFactor" v-bind:disabled.sync="isProcessing" />
            </GwFlexBox>

            <GwFlexBox colspan="2"  class="py-1" justify="end" :noWrap="true">
                <BaseInput colspan="2" :outlined="true"  :label="$t('num_of_row')" v-model="addNum" class="px-1" number style="width: 140px">
                    <template v-slot:append>
                        <div class="d-flex">
                            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd" class="ml-2"/>
                        </div>
                    </template>
                </BaseInput>
            </GwFlexBox>


            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  
            ></BaseGridView>

        </GwGridLayout>
    </v-container>  
</template>


<script>
import HROrg from '@/components/part/10/controls/hr_organization.vue';

export default {
    layout: 'default',
    middleware: 'user',
    components: { 
        HROrg,
    },


    data: () => ({
        gridHeight:null,
        selectedCompany:null,
        selectedEvaPeriod:null,
        selectedEvaGroup: null,
        searchText:'',

        copyFromEvaPeriod:null,
        copyFromEvaGroup:null,
        copyToEvaPeriod:null,
        copyToEvaGroup:null,
        addNum:1,
        setElementType:null,
        setFactorType:null,

        header:[],
        companyList:[],
        lstEvaPeriod: [],
        lstEvaGroup: [],
        lstEvaGroupFrom:[],
        lstEvaGroupTo:[],
        lstElementType:[],
        lstFactorType:[],


        dsoGetEvaPeriod: {
            type: 'grid',
            selpro: 'hr_sel_1050020_get_eva_period',
        },

        dsoGetEvaGroup: {
            type: 'grid',
            selpro: 'hr_sel_1050030_get_eva_group',
        },

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1050030_factor',
            updpro: 'hr_upd_1050030_factor',
            elname: [
                "_rowstatus", "PK", "THR_EVA_GROUP_PK", "ELEMENT_TYPE", "ELEMENT_NM", "ELEMENT_FNM", "ELEMENT_LNM", "FACTOR_TYPE", "FACTOR_NM", "FACTOR_LNM", "FACTOR_FNM", "SEQ", "WEIGHT", "REMARK"
            ],
            requirecol: [
                'ELEMENT_TYPE', "ELEMENT_NM", "FACTOR_TYPE", "FACTOR_NM"//, "WEIGHT"
            ]

        },
        dsoCopy: {
            type: "process",
            updpro: 'hr_pro_1050030_factor_copy',
        }
    }),
    watch: {
        selectedCompany: function (value) {
            if (value) {
                this.getEvaPeriod();
            }
        },
        selectedEvaPeriod: function (value) {
            if (value) {
                this.getEvaGroup(value, "lstEvaGroup");
            }
        },
        copyFromEvaPeriod: function (value) {
            if (value) {
                this.getEvaGroup(value, "lstEvaGroupFrom");
            }
        },
        copyToEvaPeriod: function (value) {
            if (value) {
                this.getEvaGroup(value, "lstEvaGroupTo");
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
    },

    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.prepareCommonData();
    },

    methods: {
        async prepareCommonData(){
            this.companyList = await this._getCompanyByUser(this.user.PK);
            let listCommonCode = await this._getCommonCode2(["HR0219", "HR0243"] ,  this.selectedCompany  );

            this.lstElementType = listCommonCode[0];
            this.lstFactorType = listCommonCode[1];

            this.createHeader();
        },

        createHeader() {
            this.header = [
                { title: ("eva_group"), field: "EVA_GROUP_NM", editable: false, type: "", width:200, fixed:true },
                { title: ("seq" )     , field:"SEQ"        , editable: true  , type: "", width:50 , fixed:true},

                { title: ("element_type" )     , field:"ELEMENT_TYPE" , editable: true  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstElementType } },
                { title: ("element_nm" )     , field:"ELEMENT_NM"        , editable: true  , type: "", width:200},
                { title: ("element_lnm" )     , field:"ELEMENT_LNM"        , editable: true  , type: "", width:200},
                { title: ("element_fnm" )     , field:"ELEMENT_FNM"        , editable: true  , type: "" , width:200, visible: false},

                { title: ("factor_type" )     , field:"FACTOR_TYPE" , editable: true  , datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstFactorType } },
                { title: ("factor_nm" )     , field:"FACTOR_NM"        , editable: true  , type: "", width:200},
                { title: ("factor_lnm" )     , field:"FACTOR_LNM"        , editable: true  , type: "", width:200},
                { title: ("factor_fnm" )     , field:"FACTOR_FNM"        , editable: true  , type: "" , width:200, visible: false},

                { title: ("weight" )     , field:"WEIGHT"        , editable: true  , type: "number" , width:50, visible: false},
                { title: ("remark" )     , field:"REMARK"        , editable: true  , type: "" , width:200},
                
            ];
        },

        async getEvaPeriod() {
            this.dsoGetEvaPeriod.para =  [this.selectedCompany]
            const result = await this._dsoCall(this.dsoGetEvaPeriod, 'select', false);
            if(result) {
                this.lstEvaPeriod = [...result];
                try { this.selectedEvaPeriod = result[0].PK; } catch{}
            }
        },

        async getEvaGroup(eva_period, lstObj) {
            this.dsoGetEvaGroup.para = [eva_period];

            const result = await this._dsoCall( this.dsoGetEvaGroup, 'select', false);
            if(result) {
                this[lstObj] = [...result];
                if(lstObj == "lstEvaGroup" || lstObj == "lstEvaGroupTo" ) {
                    this[lstObj].unshift({PK: "ALL", NAME: this.$t('select_all') });
                }
                
            }
        },

        getParameter() {
            let pa = [
                this.selectedEvaPeriod, this.selectedEvaGroup, this.searchText
            ];
            return pa;
        },

        async onCopyConfirm(){
            await this.onProcessConfirm( "COPY", this.onCopy, this.$t('all_current_factors_of_to_eva_group_will_be_delete_do_you_want_to_continue') );
        },

        async onCopy(){
            if(this.copyFromEvaGroup == this.copyToEvaGroup) {
                this.showNotification("warning", this.$t("cannot_copy_to_the_same_group"), '');
                return;
            }

            this.dsoCopy.para = [this.copyFromEvaGroup, this.copyToEvaGroup, this.copyToEvaPeriod];
            const result = await this._dsoCall(this.dsoCopy, 'process', true);
            if(result) {
              this.onSearch();
            } 

        },

        async onSearch(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dso);
        },

        async onSave() {
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSave(this.dso);
        },

        async onAdd(){
            if(this.selectedEvaGroup == "ALL") {
                this.showNotification("warning", this.$t("please_select_eva_group_to_add"), '');
                return;
            }

            let eva_group = this.lstEvaGroup.find(q => q.PK == this.selectedEvaGroup);

            let datas = [];
            let idx = 0;
            while(idx < this.addNum) {
                datas.push({
                    THR_EVA_GROUP_PK: eva_group.PK
                    , EVA_GROUP_NM : eva_group.NAME
                    , SEQ: this.$refs.idGrid.getData().length + 1 + idx++
                });
            }

            this.$refs.idGrid.onAdds(datas, true);
        },

        async onDelete(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onDelete(this.dso);
        },

        async onPrint(){},

        onSetElement(){
            this.$refs.idGrid.onSet("ELEMENT_TYPE", this.setElementType);
        },

        onSetFactor(){
            this.$refs.idGrid.onSet("FACTOR_TYPE", this.setFactorType);
        },
    },
}
</script>