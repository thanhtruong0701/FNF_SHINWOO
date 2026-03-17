<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row align="center" class="px-2">
            <hr-basic-filter 
                :buttons="button1"
                @onsearch="onSearch" 
                :isProcess="isProcessing"
            ></hr-basic-filter>
        </v-row>

        <v-row class="px-4 py-1">

            <v-col cols="12" lg="3" class="px-1 py-1" >
                <BaseDatePicker v-model="selectedYear" year outlined default :label="$t('year')"></BaseDatePicker>
            </v-col>
            <v-col cols="12" lg="6" class="px-1 py-1" >
                
                 <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('detail_reg_type')" :lstData="detailRegType" v-model="selectedDetailRegType" > </BaseSelect>                 
            </v-col>
        </v-row>

        <v-row align="center" class="px-4 py-1">
          
            <BaseGridView :headertype="1" ref='idGrid'
                        :editable="true" :fixselectionmode="'singlecell'"
                        :height="limitHeight"
                        :header="header1"
                        ></BaseGridView>    
        </v-row>


  </v-container>  
</template> 






<script>
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
        'hr-grid' :HRBasicGrid ,
        'hr-basic-filter' :HRBasicFilter ,
    },

    data: () => ({
       button1:["search"],
       lstOrg:[],
       detailRegType:[],
       detailRegTypeGrid:[],
       selectedYear:null,
       selectedDetailRegType:'ALL',
       header1:[]
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },


    methods: {
        async prepareCommonData(){
            this.lstOrg = await this._getOrgByUser(this.user.PK);

            let parentCodes = [
                "HR0055"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );
            this.detailRegType = listCommonCode[0];
            this.detailRegTypeGrid = [...this.detailRegType ];

            this.detailRegType.push({CODE:'ALL', NAME:this.$t('select_all')});
        },

        async createHeader() {
            await this.prepareCommonData();
            this.header1 = [
                { title: this.$t("tco_org_pk" )     , field:"TCO_ORG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}},
                { title: this.$t("emp_id" )         , field:"EMP_ID"            , editable: false  , type: ""},
                { title: this.$t("full_name")       , field:"FULL_NAME"         , editable: false  , type: ""},
                { title: this.$t("join_dt")         , field:"JOIN_DT"           , editable: false  , type: "date"},
                { title: this.$t("regulation" )     , field:"REGULATION"        , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.detailRegTypeGrid}},

                { title: this.$t("social_no")       , field:"SOCIAL_NO"         , editable: false  , type: ""},
                { title: this.$t("progressvie")     , field:"PROGRESSVIE"       , editable: false  , type: "", format:"###,###,###.##"},

                { title: this.$t("jan")   , field:"JAN"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("feb")   , field:"FEB"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("mar")   , field:"MAR"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("apr")   , field:"APR"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("may")   , field:"MAY"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("jun")   , field:"JUN"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("jul")   , field:"JUL"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("aug")   , field:"AUG"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("sep")   , field:"SEP"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("oct")   , field:"OCT"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("nov")   , field:"NOV"       , editable: false  , type: "", format:"###,###,###.##"},
                { title: this.$t("dec")   , field:"DEC"       , editable: false  , type: "", format:"###,###,###.##"},
            ];
           
        },

       
        

        async onSearch(p_search){
            let pa = p_search;
            pa.push(this.selectedYear);
            pa.push(this.selectedDetailRegType);
            const dso = {
                type: 'grid',
                selpro: 'hr_sel_1040070_progressive',
                para: pa
            }

            this.$refs.idGrid.onSearch(dso);
        },
        

    } 


  }
</script>
