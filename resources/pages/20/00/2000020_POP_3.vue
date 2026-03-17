<template>
  <v-dialog id="deli-location-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("deli_location_list", "common") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row no-gutters>
          <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="space-between">
              <v-col cols="12">
                <v-card outlined tile>
                  <v-container fluid>
                    <v-row dense align="center" justify="space-between">
                      <v-col cols="4"  class="pt-3">
                        <BaseSelect
                              :label="$t('company')"
                              v-model="modelSearch.P_TCO_COMPANY_PK"
                              :lstData="dataList.lstCompany"
                              item-text="TEXT"
                              item-value="PK"
                            />
                      </v-col>
                      <v-col md="2" class="pt-3">
                            <BaseSelect
                              :label="$t('partner_type')"
                              v-model="modelSearch.P_LG_PARTNER_TYPE"
                              :lstData="dataList.lstPartnerType"
                              item-text="NAME"
                              item-value="CODE"
                            />
                      </v-col>                    
                      <v-col cols="4"  class="pt-3">
                        <BaseInput v-model="modelSearch.P_CUSTOMER" :label="$t('customer')" />                       
                      </v-col>                      

                      <v-col cols="2"  class="pt-3">
                         <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>         
                          <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onSelectMultiple"/>         
                         </v-row>
                      </v-col>
                    </v-row>
                  </v-container>
                </v-card>
              </v-col>
            </v-row>

            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col cols="12" class="py-0">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_2000020_POP_2_01"
                    :select_mode="multiSelectMode ? 'MultipleHideBox' : 'Single'"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch.P_TCO_COMPANY_PK,
                          this.modelSearch.P_LG_PARTNER_TYPE,
                          this.modelSearch.P_CUSTOMER,
                          this.modelSearch.P_PARTNER_TYPE_2
                      ]"                                      
                  :header="[                                          
                    {dataField: 'PARTNER_ID',caption: this.$t('cust_id'), allowEditing: false },                        
                    {dataField: 'PARTNER_NAME',caption: this.$t('cust_name'), allowEditing: false, width: 200 }, 
                    {dataField: 'PARTNER_LNAME',caption: this.$t('f_name_01'), allowEditing: false, width: 200 }, 
                    {dataField: 'PARTNER_FNAME',caption: this.$t('f_name_02'), allowEditing: false, width: 200 }, 
                    {dataField: 'CUST_GROUP',caption: this.$t('cust_group'), allowEditing: false, width: 100 },
                    {dataField: 'ADDR1',caption: this.$t('address'), allowEditing: false }
                  ]"           
                  />

              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "partner-dialog",
  // props: ["empSelectProbs", "multiSelectMode"],
  props: {
    multiSelectMode: {
      type: Boolean,
      default: false
    }
  },

  data: () => ({
    dialogIsShow: false,
    dataList: {
      lstCompany: [],
      lstPartnerType: []
    } ,
    modelSearch: {
      P_TCO_COMPANY_PK: "",
      P_LG_PARTNER_TYPE: "",
      P_CUSTOMER: "",
      P_PARTNER_TYPE_2: "",
    }

  }),

  created() {
    this.modelSearch.P_TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    this.getCompanyList();
    this.getPartnerTypeList();
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 320;
    }
  },

  watch: {
    selectedCompany(val) {
      if (val) {
        this.onSearch();
      }
    },
    selectedPartnerType(val) {
      if (val) this.onSearch();
    }
  },

  methods: {
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.dataList.lstCompany = result;
      } else {
        this.dataList.lstCompany = [];
      }
    },

    async getPartnerTypeList() {
      this.dataList.lstPartnerType = await this._getCommonCode("LGGS0106");
      this.dataList.lstPartnerType.unshift({ CODE: "", NAME: "" }); 
    },

    onSearch() {
      this.$refs.grdDetail01.loadData();
    },


    onCellDbClick(_event) {          
          let rtn_data = _event.data;
          this.callBackData(rtn_data);            
    },

    onSelectMultiple() {
      let rtn_data =  this.multiSelectMode ? this.$refs.grdDetail01.selectedDatas : this.$refs.grdDetail01.selectedDatas[0];
      this.callBackData(rtn_data);
    },

    callBackData(datas) {
      this.$emit("callBackData", datas);
      this.dialogIsShow = false;
    }
  }
};
</script>
