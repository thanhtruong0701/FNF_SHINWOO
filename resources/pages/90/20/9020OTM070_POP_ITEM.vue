<template>
  <v-dialog id="item-dialog" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("item_list") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row no-gutters>
          <v-col md="12">
            <!-- Search Panel -->
            <v-row align="center" justify="space-between">
              <v-col md="12">
                <v-card outlined tile>
                  <v-container fluid>
                    <v-row dense align="center" >
                      <v-col md="4">
                        <BaseSelect :label="$t('item_group')" v-model="selectedGroup" :lstData="GroupList" item-text="TEXT" item-value="PK"/>
                      </v-col>
                      <v-col md="4">
                        <BaseInput :label="$t('item')" v-model="txtItemNM" @keypress.enter="onSearch"/>
                      </v-col>
                      <v-col md="4">
                        <v-row justify="end" class="mr-1">
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
                          <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="callBackData" />
                        </v-row>                        
                      </v-col>
                    </v-row>                   
                  </v-container>
                </v-card>
              </v-col>
            </v-row>

            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col md="12" class="py-0">
                <v-card outlined tile v-resize="onResize">
                  <DataGridView
                    ref="grdItem1"
                    :select_mode="multiSelectMode ? 'MultipleHideBox' : 'Single'"
                    :max_height="limitHeight"
                    :header="[ 
                      {
                        dataField: 'ITEM_CODE',
                        caption: this.$t('item_code'),
                      },
                      {
                        dataField: 'ITEM_NAME',
                        caption: this.$t('item_name'),
                      },
                      {
                        dataField: 'IT_GRP',
                        caption: this.$t('item_group'),
                      },
                      {
                        dataField: 'UOM',
                        caption: this.$t('item_uom'),
                      },
                      {
                        dataField: 'DESCRIPTION',
                        caption: this.$t('remark'),
                      }
                    ]"
                    sel_procedure="LG_SEL_9020OTM070_POP_ITEM_1"
                    :filter_paras="[
                      this.selectedGroup,
                      this.txtItemNM,
                      this.txtSTItemPK,
                      this.txtCompanyPK
                    ]"
                    @cellDblClick="callBackData"
                  />
                </v-card>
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
    middleware: "user",
    components: {    
  },
  data: () => ({
    multiSelectMode: false,
    dialogIsShow: false,
    dataList: [],
    selectedDatas: [],

    GroupList: [],
    selectedGroup: "",

    statusList:[],
    selectedStatus:"A",

    txtItemNM: "",
    txtSTItemPK: "",
    txtCompanyPK: "",
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 320;
    }
  },

  watch: {
    dialogIsShow(val) {
      if (val === true) {       
        this.getGroupList();
      }
      else
      {
        this.$refs.grdItem1.Clear();
      }
    },   
  },

  methods: {
    onSearch()
    {
      this.$refs.grdItem1.loadData();
    },
    /*NOTE: */
    async getGroupList() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SYS_GET_GROUP_ITEM_COMPANY",
        para: ['|Y|||Y|Y', this.txtCompanyPK],
      };
      this.GroupList = await this._dsoCall(dso, "select", false);
      if (this.GroupList.length > 0) {
        this.selectedGroup = 108; // this.dataList.GroupList[0]["PK"];        
      }     
    },

    callBackData() {
      this.$emit("callBackData", this.multiSelectMode ? this.$refs.grdItem1.selectedDatas : this.$refs.grdItem1.selectedDatas[0]);
      this.dialogIsShow = false;
    }
  }
};
</script>
